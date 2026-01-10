import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { InvoicesFacade } from '../../services/invoices.facade';
import { DeliveryOrdersFacade } from '../../../delivery-orders/services/delivery-orders.facade';

interface SelectedDO {
  id: string;
  doNumber: string;
  buyerName: string;
  lotNo: string;
  quantity: number;
  godownName: string;
  itemName: string;
  rate?: number;
  amount?: number;
}

@Component({
  selector: 'app-invoice-wizard',
  templateUrl: './invoice-wizard.component.html',
  styleUrls: ['./invoice-wizard.component.scss']
})
export class InvoiceWizardComponent implements OnInit, OnDestroy {
  currentStep = 1;
  totalSteps = 3;
  
  // Step 1: DO Selection
  availableDOs: any[] = [];
  selectedDOs: SelectedDO[] = [];
  
  // Step 2: Charges Form
  chargesForm!: FormGroup;
  
  // Step 3: Review
  invoiceTotal = 0;
  subtotal = 0;
  totalCharges = 0;
  
  loading$ = this.invoicesFacade.loading$;
  isSubmitting = false;
  
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private invoicesFacade: InvoicesFacade,
    private deliveryOrdersFacade: DeliveryOrdersFacade,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeChargesForm();
    this.loadAvailableDOs();
    this.setupFormListeners();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeChargesForm(): void {
    this.chargesForm = this.fb.group({
      weight: [0, [Validators.min(0)]],
      tulai: [0, [Validators.min(0)]],
      plastic: [0, [Validators.min(0)]],
      bardana: [0, [Validators.min(0)]],
      cartage: [0, [Validators.min(0)]]
    });
  }

  private setupFormListeners(): void {
    // Recalculate totals when charges change
    this.chargesForm.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateTotals());
  }

  private loadAvailableDOs(): void {
    // Load DOs that are not yet invoiced
    this.deliveryOrdersFacade.orders$
      .pipe(takeUntil(this.destroy$))
      .subscribe((orders: any[]) => {
        this.availableDOs = orders.filter((order: any) => 
          !order.isInvoiced && !order.cancelledBy
        );
      });
  }

  // Step 1: DO Selection Methods
  toggleDOSelection(doItem: any): void {
    const index = this.selectedDOs.findIndex(d => d.id === doItem.id);
    
    if (index > -1) {
      this.selectedDOs.splice(index, 1);
    } else {
      this.selectedDOs.push({
        id: doItem.id,
        doNumber: doItem.doNumber,
        buyerName: doItem.buyerName,
        lotNo: doItem.lotNo,
        quantity: doItem.quantity,
        godownName: doItem.godownName,
        itemName: doItem.itemName,
        rate: doItem.rate || 0,
        amount: (doItem.rate || 0) * doItem.quantity
      });
    }
    
    this.calculateTotals();
  }

  isDOSelected(doId: string): boolean {
    return this.selectedDOs.some(d => d.id === doId);
  }

  removeDO(doId: string): void {
    this.selectedDOs = this.selectedDOs.filter(d => d.id !== doId);
    this.calculateTotals();
  }

  // Step Navigation
  nextStep(): void {
    if (this.canProceedToNextStep()) {
      this.currentStep++;
      if (this.currentStep === 3) {
        this.calculateTotals();
      }
    }
  }

  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  canProceedToNextStep(): boolean {
    switch (this.currentStep) {
      case 1:
        return this.selectedDOs.length > 0;
      case 2:
        return this.chargesForm.valid;
      case 3:
        return true;
      default:
        return false;
    }
  }

  // Calculations
  private calculateTotals(): void {
    // Calculate subtotal from selected DOs
    this.subtotal = this.selectedDOs.reduce((sum, doItem) => sum + (doItem.amount || 0), 0);
    
    // Calculate total charges
    const charges = this.chargesForm.value;
    this.totalCharges = (charges.weight || 0) + 
                        (charges.tulai || 0) + 
                        (charges.plastic || 0) + 
                        (charges.bardana || 0) + 
                        (charges.cartage || 0);
    
    // Calculate invoice total
    this.invoiceTotal = this.subtotal + this.totalCharges;
  }

  getChargeValue(field: string): number {
    return this.chargesForm.get(field)?.value || 0;
  }

  // Submit Invoice
  createInvoice(): void {
    if (this.selectedDOs.length === 0) {
      alert('Please select at least one delivery order');
      return;
    }

    this.isSubmitting = true;

    const invoiceData = {
      deliveryOrderIds: this.selectedDOs.map(d => d.id),
      charges: {
        weight: this.getChargeValue('weight'),
        tulai: this.getChargeValue('tulai'),
        plastic: this.getChargeValue('plastic'),
        bardana: this.getChargeValue('bardana'),
        cartage: this.getChargeValue('cartage')
      },
      subtotal: this.subtotal,
      totalCharges: this.totalCharges,
      totalAmount: this.invoiceTotal
    };

    this.invoicesFacade.createInvoice(invoiceData)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.router.navigate(['/invoices']);
        },
        error: () => {
          this.isSubmitting = false;
        }
      });
  }

  cancel(): void {
    if (confirm('Are you sure you want to cancel? All progress will be lost.')) {
      this.router.navigate(['/invoices']);
    }
  }

  // Helper Methods
  get stepTitle(): string {
    switch (this.currentStep) {
      case 1: return 'Select Delivery Orders';
      case 2: return 'Enter Billing Charges';
      case 3: return 'Review & Confirm';
      default: return '';
    }
  }

  get stepDescription(): string {
    switch (this.currentStep) {
      case 1: return 'Select one or more delivery orders to include in this invoice';
      case 2: return 'Enter additional billing charges for this invoice';
      case 3: return 'Review the invoice details and confirm to create';
      default: return '';
    }
  }

  get progressPercentage(): number {
    return (this.currentStep / this.totalSteps) * 100;
  }
}
