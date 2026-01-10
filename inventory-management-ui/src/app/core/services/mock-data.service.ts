import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private mockDelay = 500; // Simulate network delay

  // Mock Users
  private users = [
    { id: 1, username: 'admin', email: 'admin@inventory.com', role: 'Admin', isActive: true, createdAt: new Date(), updatedAt: new Date() },
    { id: 2, username: 'john.doe', email: 'john@inventory.com', role: 'User', isActive: true, createdAt: new Date(), updatedAt: new Date() },
    { id: 3, username: 'jane.smith', email: 'jane@inventory.com', role: 'User', isActive: false, createdAt: new Date(), updatedAt: new Date() }
  ];

  // Mock Companies
  private companies = [
    { id: 1, name: 'ABC Corporation', code: 'ABC001', address: '123 Business St, City', contactPerson: 'John Manager', contactNumber: '+1234567890', email: 'contact@abc.com', createdAt: new Date(), updatedAt: new Date() },
    { id: 2, name: 'XYZ Industries', code: 'XYZ002', address: '456 Industrial Ave, Town', contactPerson: 'Sarah Director', contactNumber: '+0987654321', email: 'info@xyz.com', createdAt: new Date(), updatedAt: new Date() }
  ];

  // Mock Parties
  private parties = [
    { id: 1, name: 'Global Traders', type: 'Buyer', address: '789 Trade Plaza', contactPerson: 'Mike Buyer', contactNumber: '+1122334455', email: 'mike@global.com', createdAt: new Date(), updatedAt: new Date() },
    { id: 2, name: 'Premium Suppliers', type: 'Seller', address: '321 Supply Chain Rd', contactPerson: 'Lisa Seller', contactNumber: '+5544332211', email: 'lisa@premium.com', createdAt: new Date(), updatedAt: new Date() }
  ];

  // Mock Items
  private items = [
    { id: 1, name: 'Wheat Flour', code: 'ITEM001', category: 'Grains', unit: 'Kg', description: 'Premium quality wheat flour', createdAt: new Date(), updatedAt: new Date() },
    { id: 2, name: 'Rice', code: 'ITEM002', category: 'Grains', unit: 'Kg', description: 'Basmati rice', createdAt: new Date(), updatedAt: new Date() },
    { id: 3, name: 'Cooking Oil', code: 'ITEM003', category: 'Oils', unit: 'Liter', description: 'Refined cooking oil', createdAt: new Date(), updatedAt: new Date() }
  ];

  // Mock Godowns
  private godowns = [
    { id: 1, name: 'Warehouse A', code: 'WH-A', location: 'North Zone', capacity: '5000 MT', description: 'Main warehouse', createdAt: new Date(), updatedAt: new Date() },
    { id: 2, name: 'Warehouse B', code: 'WH-B', location: 'South Zone', capacity: '3000 MT', description: 'Secondary warehouse', createdAt: new Date(), updatedAt: new Date() }
  ];

  // Mock Bookings
  private bookings = [
    { id: 1, bookingNumber: 'BK-2024-001', bookingDate: new Date('2024-01-15'), companyId: 1, companyName: 'ABC Corporation', partyId: 1, partyName: 'Global Traders', itemId: 1, itemName: 'Wheat Flour', quantity: 1000, rate: 45.50, amount: 45500, status: 'Confirmed', createdAt: new Date(), updatedAt: new Date() },
    { id: 2, bookingNumber: 'BK-2024-002', bookingDate: new Date('2024-01-16'), companyId: 2, companyName: 'XYZ Industries', partyId: 2, partyName: 'Premium Suppliers', itemId: 2, itemName: 'Rice', quantity: 500, rate: 65.00, amount: 32500, status: 'Pending', createdAt: new Date(), updatedAt: new Date() },
    { id: 3, bookingNumber: 'BK-2024-003', bookingDate: new Date('2024-01-17'), companyId: 1, companyName: 'ABC Corporation', partyId: 1, partyName: 'Global Traders', itemId: 3, itemName: 'Cooking Oil', quantity: 200, rate: 120.00, amount: 24000, status: 'Confirmed', createdAt: new Date(), updatedAt: new Date() }
  ];

  // Mock Stock Lots
  private stockLots = [
    { id: 1, lotNumber: 'LOT-001', bookingNumber: 'BK-2024-001', bookingId: 1, godownId: 1, godownName: 'Warehouse A', itemId: 1, itemName: 'Wheat Flour', initialQuantity: 1000, soldQuantity: 300, reservedQuantity: 200, inHandQuantity: 500, entryDate: new Date('2024-01-20'), remarks: 'First lot', createdAt: new Date(), updatedAt: new Date() },
    { id: 2, lotNumber: 'LOT-002', bookingNumber: 'BK-2024-003', bookingId: 3, godownId: 2, godownName: 'Warehouse B', itemId: 3, itemName: 'Cooking Oil', initialQuantity: 200, soldQuantity: 50, reservedQuantity: 0, inHandQuantity: 150, entryDate: new Date('2024-01-21'), remarks: '', createdAt: new Date(), updatedAt: new Date() }
  ];

  // Mock Stock Movements
  private stockMovements = [
    { id: 1, stockLotId: 1, movementType: 'In', quantity: 1000, movementDate: new Date('2024-01-20'), referenceType: 'Booking', referenceId: 1, remarks: 'Initial stock entry', createdAt: new Date() },
    { id: 2, stockLotId: 1, movementType: 'Out', quantity: 300, movementDate: new Date('2024-01-22'), referenceType: 'DeliveryOrder', referenceId: 1, remarks: 'Delivery to customer', createdAt: new Date() },
    { id: 3, stockLotId: 1, movementType: 'Reserved', quantity: 200, movementDate: new Date('2024-01-23'), referenceType: 'DeliveryOrder', referenceId: 2, remarks: 'Reserved for pending DO', createdAt: new Date() }
  ];

  // Mock Delivery Orders
  private deliveryOrders = [
    { id: 1, doNumber: 'DO-2024-001', doDate: new Date('2024-01-22'), stockLotId: 1, lotNumber: 'LOT-001', buyerId: 1, buyerName: 'Global Traders', quantity: 300, hasWeight: true, weight: 300, validityDate: new Date('2024-01-27'), isExpired: false, remarks: '', createdAt: new Date(), updatedAt: new Date() },
    { id: 2, doNumber: 'DO-2024-002', doDate: new Date('2024-01-10'), stockLotId: 2, lotNumber: 'LOT-002', buyerId: 2, buyerName: 'Premium Suppliers', quantity: 50, hasWeight: false, weight: 0, validityDate: new Date('2024-01-15'), isExpired: true, remarks: 'Urgent delivery', createdAt: new Date(), updatedAt: new Date() }
  ];

  // Mock Invoices
  private invoices = [
    { id: 1, invoiceNumber: 'INV-2024-001', invoiceDate: new Date('2024-01-22'), deliveryOrderId: 1, doNumber: 'DO-2024-001', buyerId: 1, buyerName: 'Global Traders', baseAmount: 13650, totalCharges: 1500, totalAmount: 15150, paidAmount: 15150, paymentStatus: 'Paid', remarks: '', createdAt: new Date(), updatedAt: new Date() },
    { id: 2, invoiceNumber: 'INV-2024-002', invoiceDate: new Date('2024-01-23'), deliveryOrderId: 2, doNumber: 'DO-2024-002', buyerId: 2, buyerName: 'Premium Suppliers', baseAmount: 6000, totalCharges: 800, totalAmount: 6800, paidAmount: 3000, paymentStatus: 'Partial', remarks: '', createdAt: new Date(), updatedAt: new Date() },
    { id: 3, invoiceNumber: 'INV-2024-003', invoiceDate: new Date('2024-01-24'), deliveryOrderId: 1, doNumber: 'DO-2024-001', buyerId: 1, buyerName: 'Global Traders', baseAmount: 24000, totalCharges: 2000, totalAmount: 26000, paidAmount: 0, paymentStatus: 'Pending', remarks: '', createdAt: new Date(), updatedAt: new Date() }
  ];

  // Dashboard KPIs
  private dashboardKPIs = {
    totalBookings: 15,
    totalBookingsChange: 12.5,
    pendingDeliveries: 8,
    pendingDeliveriesChange: -5.2,
    stockValue: 2450000,
    stockValueChange: 8.3,
    pendingPayments: 145000,
    pendingPaymentsChange: 15.7
  };

  // Needs Attention Items
  private needsAttention = [
    { type: 'delivery', title: 'DO-2024-002 Expired', description: 'Delivery order expired 9 days ago', severity: 'high', link: '/delivery-orders', date: new Date('2024-01-15') },
    { type: 'payment', title: 'INV-2024-003 Payment Pending', description: 'Invoice amount: ₹26,000', severity: 'medium', link: '/invoices', date: new Date('2024-01-24') },
    { type: 'stock', title: 'Low Stock Alert', description: 'Wheat Flour - Only 500 units remaining', severity: 'medium', link: '/stock', date: new Date() }
  ];

  constructor() {}

  // Helper method to simulate API delay
  private withDelay<T>(data: T): Observable<T> {
    return of(data).pipe(delay(this.mockDelay));
  }

  // Helper to create paginated response
  private paginate<T>(items: T[], page: number = 1, pageSize: number = 10) {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return {
      items: items.slice(start, end),
      total: items.length,
      page,
      pageSize
    };
  }

  // Users
  getUsers(page: number = 1, pageSize: number = 10): Observable<any> {
    return this.withDelay(this.paginate(this.users, page, pageSize));
  }

  createUser(user: any): Observable<any> {
    const newUser = { ...user, id: this.users.length + 1, createdAt: new Date(), updatedAt: new Date() };
    this.users.push(newUser);
    return this.withDelay(newUser);
  }

  updateUser(id: number, user: any): Observable<any> {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...user, updatedAt: new Date() };
      return this.withDelay(this.users[index]);
    }
    return this.withDelay(null);
  }

  deleteUser(id: number): Observable<any> {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users.splice(index, 1);
    }
    return this.withDelay({ success: true });
  }

  // Companies
  getCompanies(page: number = 1, pageSize: number = 10): Observable<any> {
    return this.withDelay(this.paginate(this.companies, page, pageSize));
  }

  createCompany(company: any): Observable<any> {
    const newCompany = { ...company, id: this.companies.length + 1, createdAt: new Date(), updatedAt: new Date() };
    this.companies.push(newCompany);
    return this.withDelay(newCompany);
  }

  updateCompany(id: number, company: any): Observable<any> {
    const index = this.companies.findIndex(c => c.id === id);
    if (index !== -1) {
      this.companies[index] = { ...this.companies[index], ...company, updatedAt: new Date() };
      return this.withDelay(this.companies[index]);
    }
    return this.withDelay(null);
  }

  deleteCompany(id: number): Observable<any> {
    const index = this.companies.findIndex(c => c.id === id);
    if (index !== -1) {
      this.companies.splice(index, 1);
    }
    return this.withDelay({ success: true });
  }

  // Parties
  getParties(page: number = 1, pageSize: number = 10): Observable<any> {
    return this.withDelay(this.paginate(this.parties, page, pageSize));
  }

  createParty(party: any): Observable<any> {
    const newParty = { ...party, id: this.parties.length + 1, createdAt: new Date(), updatedAt: new Date() };
    this.parties.push(newParty);
    return this.withDelay(newParty);
  }

  updateParty(id: number, party: any): Observable<any> {
    const index = this.parties.findIndex(p => p.id === id);
    if (index !== -1) {
      this.parties[index] = { ...this.parties[index], ...party, updatedAt: new Date() };
      return this.withDelay(this.parties[index]);
    }
    return this.withDelay(null);
  }

  deleteParty(id: number): Observable<any> {
    const index = this.parties.findIndex(p => p.id === id);
    if (index !== -1) {
      this.parties.splice(index, 1);
    }
    return this.withDelay({ success: true });
  }

  // Items
  getItems(page: number = 1, pageSize: number = 10): Observable<any> {
    return this.withDelay(this.paginate(this.items, page, pageSize));
  }

  createItem(item: any): Observable<any> {
    const newItem = { ...item, id: this.items.length + 1, createdAt: new Date(), updatedAt: new Date() };
    this.items.push(newItem);
    return this.withDelay(newItem);
  }

  updateItem(id: number, item: any): Observable<any> {
    const index = this.items.findIndex(i => i.id === id);
    if (index !== -1) {
      this.items[index] = { ...this.items[index], ...item, updatedAt: new Date() };
      return this.withDelay(this.items[index]);
    }
    return this.withDelay(null);
  }

  deleteItem(id: number): Observable<any> {
    const index = this.items.findIndex(i => i.id === id);
    if (index !== -1) {
      this.items.splice(index, 1);
    }
    return this.withDelay({ success: true });
  }

  // Godowns
  getGodowns(page: number = 1, pageSize: number = 10): Observable<any> {
    return this.withDelay(this.paginate(this.godowns, page, pageSize));
  }

  createGodown(godown: any): Observable<any> {
    const newGodown = { ...godown, id: this.godowns.length + 1, createdAt: new Date(), updatedAt: new Date() };
    this.godowns.push(newGodown);
    return this.withDelay(newGodown);
  }

  updateGodown(id: number, godown: any): Observable<any> {
    const index = this.godowns.findIndex(g => g.id === id);
    if (index !== -1) {
      this.godowns[index] = { ...this.godowns[index], ...godown, updatedAt: new Date() };
      return this.withDelay(this.godowns[index]);
    }
    return this.withDelay(null);
  }

  deleteGodown(id: number): Observable<any> {
    const index = this.godowns.findIndex(g => g.id === id);
    if (index !== -1) {
      this.godowns.splice(index, 1);
    }
    return this.withDelay({ success: true });
  }

  // Bookings
  getBookings(page: number = 1, pageSize: number = 10): Observable<any> {
    return this.withDelay(this.paginate(this.bookings, page, pageSize));
  }

  createBooking(booking: any): Observable<any> {
    const newBooking = { ...booking, id: this.bookings.length + 1, bookingNumber: `BK-2024-${String(this.bookings.length + 1).padStart(3, '0')}`, createdAt: new Date(), updatedAt: new Date() };
    this.bookings.push(newBooking);
    return this.withDelay(newBooking);
  }

  updateBooking(id: number, booking: any): Observable<any> {
    const index = this.bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      this.bookings[index] = { ...this.bookings[index], ...booking, updatedAt: new Date() };
      return this.withDelay(this.bookings[index]);
    }
    return this.withDelay(null);
  }

  deleteBooking(id: number): Observable<any> {
    const index = this.bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      this.bookings.splice(index, 1);
    }
    return this.withDelay({ success: true });
  }

  // Stock Lots
  getStockLots(page: number = 1, pageSize: number = 10): Observable<any> {
    return this.withDelay(this.paginate(this.stockLots, page, pageSize));
  }

  getStockMovements(lotId: number): Observable<any> {
    const movements = this.stockMovements.filter(m => m.stockLotId === lotId);
    return this.withDelay(movements);
  }

  // Delivery Orders
  getDeliveryOrders(page: number = 1, pageSize: number = 10): Observable<any> {
    return this.withDelay(this.paginate(this.deliveryOrders, page, pageSize));
  }

  createDeliveryOrder(order: any): Observable<any> {
    const newOrder = { ...order, id: this.deliveryOrders.length + 1, doNumber: `DO-2024-${String(this.deliveryOrders.length + 1).padStart(3, '0')}`, createdAt: new Date(), updatedAt: new Date() };
    this.deliveryOrders.push(newOrder);
    return this.withDelay(newOrder);
  }

  updateDeliveryOrder(id: number, order: any): Observable<any> {
    const index = this.deliveryOrders.findIndex(d => d.id === id);
    if (index !== -1) {
      this.deliveryOrders[index] = { ...this.deliveryOrders[index], ...order, updatedAt: new Date() };
      return this.withDelay(this.deliveryOrders[index]);
    }
    return this.withDelay(null);
  }

  deleteDeliveryOrder(id: number): Observable<any> {
    const index = this.deliveryOrders.findIndex(d => d.id === id);
    if (index !== -1) {
      this.deliveryOrders.splice(index, 1);
    }
    return this.withDelay({ success: true });
  }

  // Invoices
  getInvoices(page: number = 1, pageSize: number = 10): Observable<any> {
    return this.withDelay(this.paginate(this.invoices, page, pageSize));
  }

  createInvoice(invoice: any): Observable<any> {
    const newInvoice = { ...invoice, id: this.invoices.length + 1, invoiceNumber: `INV-2024-${String(this.invoices.length + 1).padStart(3, '0')}`, createdAt: new Date(), updatedAt: new Date() };
    this.invoices.push(newInvoice);
    return this.withDelay(newInvoice);
  }

  updateInvoice(id: number, invoice: any): Observable<any> {
    const index = this.invoices.findIndex(i => i.id === id);
    if (index !== -1) {
      this.invoices[index] = { ...this.invoices[index], ...invoice, updatedAt: new Date() };
      return this.withDelay(this.invoices[index]);
    }
    return this.withDelay(null);
  }

  updatePaymentStatus(id: number, status: string): Observable<any> {
    const index = this.invoices.findIndex(i => i.id === id);
    if (index !== -1) {
      this.invoices[index].paymentStatus = status;
      if (status === 'Paid') {
        this.invoices[index].paidAmount = this.invoices[index].totalAmount;
      }
      return this.withDelay(this.invoices[index]);
    }
    return this.withDelay(null);
  }

  deleteInvoice(id: number): Observable<any> {
    const index = this.invoices.findIndex(i => i.id === id);
    if (index !== -1) {
      this.invoices.splice(index, 1);
    }
    return this.withDelay({ success: true });
  }

  downloadInvoicePdf(id: number): Observable<Blob> {
    // Generate a minimal valid PDF structure
    const invoice = this.invoices.find(inv => inv.id === id);
    const invoiceNumber = invoice?.invoiceNumber || 'INV-XXXX';
    
    // Minimal PDF structure (PDF 1.4)
    const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj
2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj
3 0 obj
<<
/Type /Page
/Parent 2 0 R
/Resources <<
/Font <<
/F1 <<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
>>
>>
/MediaBox [0 0 612 792]
/Contents 4 0 R
>>
endobj
4 0 obj
<<
/Length 200
>>
stream
BT
/F1 24 Tf
50 700 Td
(Invoice ${invoiceNumber}) Tj
0 -30 Td
/F1 12 Tf
(This is a mock invoice PDF.) Tj
0 -20 Td
(Generated for testing purposes.) Tj
0 -20 Td
(Total Amount: PKR ${invoice?.totalAmount || 0}) Tj
ET
endstream
endobj
xref
0 5
0000000000 65535 f
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000317 00000 n
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
566
%%EOF`;
    
    const blob = new Blob([pdfContent], { type: 'application/pdf' });
    return this.withDelay(blob);
  }

  // Dashboard
  getDashboardKPIs(): Observable<any> {
    return this.withDelay(this.dashboardKPIs);
  }

  getNeedsAttention(): Observable<any> {
    return this.withDelay(this.needsAttention);
  }
}
