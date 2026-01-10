using InventoryManagement.Application.DTOs.Invoice;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Domain.Common;

namespace InventoryManagement.Application.Interfaces;

public interface IInvoiceService
{
    Task<Result<PagedResult<InvoiceDto>>> GetInvoicesAsync(InvoiceFilterRequest filter);
    Task<Result<InvoiceDto>> GetInvoiceByIdAsync(int id);
    Task<Result<InvoiceDto>> CreateInvoiceAsync(CreateInvoiceRequest request, int userId);
    Task<Result<InvoiceDto>> UpdateInvoiceAsync(int id, CreateInvoiceRequest request, int userId);
    Task<Result> DeleteInvoiceAsync(int id, int userId);
    Task<Result<InvoiceDto>> UpdatePaymentStatusAsync(UpdatePaymentStatusRequest request, int userId);
    Task<Result<byte[]>> GeneratePdfAsync(int invoiceId);
}
