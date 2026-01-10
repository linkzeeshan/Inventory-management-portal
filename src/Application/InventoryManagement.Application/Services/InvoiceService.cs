using Microsoft.EntityFrameworkCore;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Application.DTOs.Invoice;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Common;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Enums;
using InventoryManagement.Infrastructure.Data;

namespace InventoryManagement.Application.Services;

public class InvoiceService : IInvoiceService
{
    private readonly AppDbContext _context;
    private readonly IAuditService _auditService;

    public InvoiceService(AppDbContext context, IAuditService auditService)
    {
        _context = context;
        _auditService = auditService;
    }

    public async Task<Result<PagedResult<InvoiceDto>>> GetInvoicesAsync(InvoiceFilterRequest filter)
    {
        try
        {
            var query = _context.Invoices
                .Include(i => i.Customer)
                .Include(i => i.InvoiceItems)
                .Include(i => i.InvoiceCharges)
                .Where(i => !i.IsDeleted)
                .AsQueryable();

            if (!string.IsNullOrEmpty(filter.Search))
            {
                query = query.Where(i => i.InvoiceNumber.Contains(filter.Search) ||
                                        (i.Customer != null && i.Customer.Name.Contains(filter.Search)));
            }

            if (filter.PaymentStatus.HasValue)
            {
                query = query.Where(i => i.PaymentStatus == filter.PaymentStatus.Value);
            }

            if (filter.FromDate.HasValue)
            {
                query = query.Where(i => i.InvoiceDate >= filter.FromDate.Value);
            }

            if (filter.ToDate.HasValue)
            {
                query = query.Where(i => i.InvoiceDate <= filter.ToDate.Value);
            }

            if (filter.CustomerId.HasValue)
            {
                query = query.Where(i => i.CustomerId == filter.CustomerId.Value);
            }

            var totalCount = await query.CountAsync();

            query = filter.SortBy?.ToLower() switch
            {
                "invoicedate" => filter.SortOrder?.ToLower() == "desc"
                    ? query.OrderByDescending(i => i.InvoiceDate)
                    : query.OrderBy(i => i.InvoiceDate),
                "invoicenumber" => filter.SortOrder?.ToLower() == "desc"
                    ? query.OrderByDescending(i => i.InvoiceNumber)
                    : query.OrderBy(i => i.InvoiceNumber),
                "totalamount" => filter.SortOrder?.ToLower() == "desc"
                    ? query.OrderByDescending(i => i.TotalAmount)
                    : query.OrderBy(i => i.TotalAmount),
                _ => query.OrderByDescending(i => i.InvoiceDate)
            };

            var invoices = await query
                .Skip((filter.Page - 1) * filter.PageSize)
                .Take(filter.PageSize)
                .ToListAsync();

            var invoiceDtos = invoices.Select(MapToDto).ToList();

            return Result<PagedResult<InvoiceDto>>.Success(new PagedResult<InvoiceDto>
            {
                Items = invoiceDtos,
                TotalCount = totalCount,
                Page = filter.Page,
                PageSize = filter.PageSize
            });
        }
        catch (Exception ex)
        {
            return Result<PagedResult<InvoiceDto>>.Failure($"Error retrieving invoices: {ex.Message}");
        }
    }

    public async Task<Result<InvoiceDto>> GetInvoiceByIdAsync(int id)
    {
        try
        {
            var invoice = await _context.Invoices
                .Include(i => i.Customer)
                .Include(i => i.InvoiceItems)
                .Include(i => i.InvoiceCharges)
                .FirstOrDefaultAsync(i => i.Id == id && !i.IsDeleted);

            if (invoice == null)
                return Result<InvoiceDto>.Failure("Invoice not found");

            return Result<InvoiceDto>.Success(MapToDto(invoice));
        }
        catch (Exception ex)
        {
            return Result<InvoiceDto>.Failure($"Error retrieving invoice: {ex.Message}");
        }
    }

    public async Task<Result<InvoiceDto>> CreateInvoiceAsync(CreateInvoiceRequest request, int userId)
    {
        try
        {
            decimal subTotal = request.Items?.Sum(i => i.Quantity * i.RatePerUnit) ?? 0;
            decimal taxAmount = request.Charges?.Sum(c => c.Amount) ?? 0;
            var totalAmount = subTotal + taxAmount;
            var invoiceNumber = $"INV-{DateTime.UtcNow:yyyyMMdd}-{new Random().Next(1000, 9999)}";

            var invoice = new Invoice
            {
                InvoiceNumber = invoiceNumber,
                InvoiceDate = request.InvoiceDate,
                CustomerId = request.CustomerId,
                DueDate = request.DueDate,
                SubTotal = subTotal,
                TaxAmount = taxAmount,
                TotalAmount = totalAmount,
                PaymentStatus = PaymentStatus.Unpaid,
                PaidAmount = 0,
                Comments = request.Comments,
                CreatedAt = DateTime.UtcNow,
                CreatedBy = userId
            };

            if (request.Items != null)
            {
                foreach (var item in request.Items)
                {
                    invoice.InvoiceItems.Add(new InvoiceItem
                    {
                        DeliveryOrderId = item.DeliveryOrderId,
                        ItemId = item.ItemId,
                        Description = item.Description,
                        Quantity = item.Quantity,
                        RatePerUnit = item.RatePerUnit,
                        Amount = item.Quantity * item.RatePerUnit,
                        CreatedAt = DateTime.UtcNow,
                        CreatedBy = userId
                    });
                }
            }

            if (request.Charges != null)
            {
                foreach (var charge in request.Charges)
                {
                    invoice.InvoiceCharges.Add(new InvoiceCharge
                    {
                        ChargeType = charge.ChargeType,
                        Amount = charge.Amount,
                        Description = charge.Description,
                        CreatedAt = DateTime.UtcNow,
                        CreatedBy = userId
                    });
                }
            }

            _context.Invoices.Add(invoice);
            await _context.SaveChangesAsync();

            await _auditService.LogAsync("Invoice", invoice.Id, "CREATE", null, null,
                $"Created invoice {invoice.InvoiceNumber}", userId);

            return await GetInvoiceByIdAsync(invoice.Id);
        }
        catch (Exception ex)
        {
            return Result<InvoiceDto>.Failure($"Error creating invoice: {ex.Message}");
        }
    }

    public async Task<Result<InvoiceDto>> UpdateInvoiceAsync(int id, CreateInvoiceRequest request, int userId)
    {
        try
        {
            var invoice = await _context.Invoices
                .Include(i => i.InvoiceItems)
                .Include(i => i.InvoiceCharges)
                .FirstOrDefaultAsync(i => i.Id == id && !i.IsDeleted);

            if (invoice == null)
                return Result<InvoiceDto>.Failure("Invoice not found");

            decimal subTotal = request.Items?.Sum(i => i.Quantity * i.RatePerUnit) ?? 0;
            decimal taxAmount = request.Charges?.Sum(c => c.Amount) ?? 0;

            invoice.InvoiceDate = request.InvoiceDate;
            invoice.CustomerId = request.CustomerId;
            invoice.DueDate = request.DueDate;
            invoice.SubTotal = subTotal;
            invoice.TaxAmount = taxAmount;
            invoice.TotalAmount = subTotal + taxAmount;
            invoice.Comments = request.Comments;
            invoice.UpdatedAt = DateTime.UtcNow;
            invoice.UpdatedBy = userId;

            invoice.InvoiceItems.Clear();
            if (request.Items != null)
            {
                foreach (var item in request.Items)
                {
                    invoice.InvoiceItems.Add(new InvoiceItem
                    {
                        DeliveryOrderId = item.DeliveryOrderId,
                        ItemId = item.ItemId,
                        Description = item.Description,
                        Quantity = item.Quantity,
                        RatePerUnit = item.RatePerUnit,
                        Amount = item.Quantity * item.RatePerUnit,
                        CreatedAt = DateTime.UtcNow,
                        CreatedBy = userId
                    });
                }
            }

            invoice.InvoiceCharges.Clear();
            if (request.Charges != null)
            {
                foreach (var charge in request.Charges)
                {
                    invoice.InvoiceCharges.Add(new InvoiceCharge
                    {
                        ChargeType = charge.ChargeType,
                        Amount = charge.Amount,
                        Description = charge.Description,
                        CreatedAt = DateTime.UtcNow,
                        CreatedBy = userId
                    });
                }
            }

            await _context.SaveChangesAsync();

            await _auditService.LogAsync("Invoice", invoice.Id, "UPDATE", null, null,
                $"Updated invoice {invoice.InvoiceNumber}", userId);

            return await GetInvoiceByIdAsync(invoice.Id);
        }
        catch (Exception ex)
        {
            return Result<InvoiceDto>.Failure($"Error updating invoice: {ex.Message}");
        }
    }

    public async Task<Result> DeleteInvoiceAsync(int id, int userId)
    {
        try
        {
            var invoice = await _context.Invoices.FindAsync(id);
            if (invoice == null || invoice.IsDeleted)
                return Result.Failure("Invoice not found");

            invoice.IsDeleted = true;
            invoice.UpdatedAt = DateTime.UtcNow;
            invoice.UpdatedBy = userId;

            await _context.SaveChangesAsync();

            await _auditService.LogAsync("Invoice", invoice.Id, "DELETE", null, null,
                $"Deleted invoice {invoice.InvoiceNumber}", userId);

            return Result.Success("Invoice deleted successfully");
        }
        catch (Exception ex)
        {
            return Result.Failure($"Error deleting invoice: {ex.Message}");
        }
    }

    public async Task<Result<InvoiceDto>> UpdatePaymentStatusAsync(UpdatePaymentStatusRequest request, int userId)
    {
        try
        {
            var invoice = await _context.Invoices.FindAsync(request.InvoiceId);
            if (invoice == null || invoice.IsDeleted)
                return Result<InvoiceDto>.Failure("Invoice not found");

            invoice.PaymentStatus = request.PaymentStatus;
            invoice.PaidAmount = request.PaidAmount ?? 0;
            invoice.PaymentDate = request.PaymentDate;
            invoice.UpdatedAt = DateTime.UtcNow;
            invoice.UpdatedBy = userId;

            await _context.SaveChangesAsync();

            await _auditService.LogAsync("Invoice", invoice.Id, "UPDATE_PAYMENT", "PaymentStatus",
                invoice.PaymentStatus.ToString(), request.PaymentStatus.ToString(), userId);

            return await GetInvoiceByIdAsync(invoice.Id);
        }
        catch (Exception ex)
        {
            return Result<InvoiceDto>.Failure($"Error updating payment status: {ex.Message}");
        }
    }

    public async Task<Result<byte[]>> GeneratePdfAsync(int invoiceId)
    {
        await Task.CompletedTask;
        return Result<byte[]>.Failure("PDF generation not yet implemented");
    }

    private InvoiceDto MapToDto(Invoice invoice)
    {
        return new InvoiceDto
        {
            Id = invoice.Id,
            InvoiceNumber = invoice.InvoiceNumber,
            InvoiceDate = invoice.InvoiceDate,
            CustomerId = invoice.CustomerId,
            CustomerName = invoice.Customer?.Name ?? string.Empty,
            DueDate = invoice.DueDate,
            SubTotal = invoice.SubTotal,
            TaxAmount = invoice.TaxAmount,
            TotalAmount = invoice.TotalAmount,
            PaymentStatus = invoice.PaymentStatus.ToString(),
            PaidAmount = invoice.PaidAmount,
            PaymentDate = invoice.PaymentDate,
            Comments = invoice.Comments,
            Items = invoice.InvoiceItems?.Select(i => new InvoiceItemDto
            {
                Id = i.Id,
                DeliveryOrderId = i.DeliveryOrderId,
                ItemId = i.ItemId,
                Description = i.Description,
                Quantity = i.Quantity,
                RatePerUnit = i.RatePerUnit,
                Amount = i.Amount
            }).ToList() ?? new List<InvoiceItemDto>(),
            Charges = invoice.InvoiceCharges?.Select(c => new InvoiceChargeDto
            {
                Id = c.Id,
                ChargeType = c.ChargeType,
                Amount = c.Amount,
                Description = c.Description
            }).ToList() ?? new List<InvoiceChargeDto>(),
            CreatedAt = invoice.CreatedAt
        };
    }
}
