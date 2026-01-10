import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { DeliveryOrdersFacade } from '../../services/delivery-orders.facade';
import { StockFacade } from '../../../stock/services/stock.facade';

@Component({
  selector: 'app-delivery-order-form',
  templateUrl: './delivery-order-form.component.html',
  styleUrls: ['./delivery-order-form.component.scss']
})
export class DeliveryOrderFormComponent implements OnInit, OnDestroy {
  doForm!: FormGroup;
  isEditMode = false;
  doId?: string;
  isSubmitting = false;
  
  // Available stock lot for selected item/godown
  selectedLot: any = null;
  availableQuantity = 0;
  
  private destroy$ = new Subject<void>();

  // Dropdown options
  buyerOptions = [
    { label: 'Select Buyer', value: null },
    { label: 'Global Imports Ltd', value: 1 },
    { label: 'Eastern Exports Inc', value: 2 },
    { label: 'Premium Traders', value: 3 }
  ];

  itemOptions = [
    { label: 'Select Item', value: null },
    { label: 'Rice', value: 1 },
    { label: 'Wheat', value: 2 },
    { label: 'Sugar', value: 3 }
  ];

  godownOptions = [
    { label: 'Select Godown', value: null },
    { label: 'Central Warehouse', value: 1 },
    { label: 'Eastern Warehouse', value: 2 },
    { label: 'Northern Warehouse', value: 3 }
  ];

  lotOptions: any[] = [
    { label: 'Select Lot', value: null }
  ];

  brokerOptions = [
    { label: 'No Broker', value: null },
    { label: 'Premium Brokers Inc', value: 1 },
    { label: 'Global Trade Partners', value: 2 },
    { label: 'Eastern Brokers', value: 3 }
  ];

  weightOptions = [
    { label: 'Not Specified', value: null },
    { label: 'Chota Kanta', value: 'Chota Kanta' },
    { label: 'Bara Kanta', value: 'Bara Kanta' }
  ];

  constructor(
    private fb: FormBuilder,
    private deliveryOrdersFacade: DeliveryOrdersFacade,
    private stockFacade: StockFacade,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.checkEditMode();
    this.setupFormListeners();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeForm(): void {
    const today = new Date();
    const validityDate = new Date(today);
    validityDate.setDate(validityDate.getDate() + 5); // Default 5 days

    this.doForm = this.fb.group({
      doNumber: [{ value: '', disabled: true }], // Auto-generated
      doDate: [today, Validators.required],
      validityDays: [5, [Validators.required, Validators.min(1)]],
      validityDate: [{ value: validityDate, disabled: true }],
      buyerId: [null, Validators.required],
      itemId: [null, Validators.required],
      godownId: [null, Validators.required],
      lotId: [null, Validators.required],
      quantity: [0, [Validators.required, Validators.min(1)]],
      brokerId: [null],
      weightOption: [null],
      remarks: ['']
    });
  }

  private checkEditMode(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.doId = id;
      this.isEditMode = true;
      this.loadDeliveryOrder(id);
    } else {
      // Generate DO number for new DO
      this.doForm.patchValue({ doNumber: 'DO-' + Date.now() });
    }
  }

  private loadDeliveryOrder(id: string): void {
    this.deliveryOrdersFacade.getDeliveryOrderById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (order) => {
          // Calculate validity days from dates
          const doDate = new Date(order.doDate);
          const validityDate = new Date(order.validityDate);
          const diffTime = validityDate.getTime() - doDate.getTime();
          const validityDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          this.doForm.patchValue({
            doNumber: order.doNumber,
            doDate: doDate,
            validityDays: validityDays || 5,
            validityDate: validityDate,
            buyerId: order.buyerId,
            itemId: order.itemId,
            godownId: order.godownId,
            lotId: order.lotId,
            quantity: order.quantity,
            brokerId: order.brokerId,
            weightOption: order.weightOption,
            remarks: '' // remarks not in model yet
          });
          
          // Load lot details
          if (order.lotId) {
            this.loadLotDetails(Number(order.lotId));
          }
        },
        error: () => {
          this.router.navigate(['/delivery-orders']);
        }
      });
  }

  private setupFormListeners(): void {
    // Auto-calculate validity date when DO date or validity days change
    this.doForm.get('doDate')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateValidityDate());

    this.doForm.get('validityDays')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateValidityDate());

    // Load lots when item or godown changes
    this.doForm.get('itemId')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.loadAvailableLots());

    this.doForm.get('godownId')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.loadAvailableLots());

    // Load lot details when lot is selected
    this.doForm.get('lotId')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((lotId) => {
        if (lotId) {
          this.loadLotDetails(lotId);
        } else {
          this.selectedLot = null;
          this.availableQuantity = 0;
        }
      });

    // Validate quantity against available
    this.doForm.get('quantity')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.validateQuantity());
  }

  private calculateValidityDate(): void {
    const doDate = this.doForm.get('doDate')?.value;
    const validityDays = this.doForm.get('validityDays')?.value || 5;
    
    if (doDate) {
      const validityDate = new Date(doDate);
      validityDate.setDate(validityDate.getDate() + validityDays);
      this.doForm.patchValue({ validityDate }, { emitEvent: false });
    }
  }

  private loadAvailableLots(): void {
    const itemId = this.doForm.get('itemId')?.value;
    const godownId = this.doForm.get('godownId')?.value;

    if (itemId && godownId) {
      // TODO: Implement getAvailableLots in StockFacade
      // For now, load all lots and filter client-side
      this.stockFacade.lots$
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (lots: any[]) => {
            const filteredLots = lots.filter((lot: any) => 
              lot.itemId === itemId && 
              lot.godownId === godownId && 
              lot.inHandQuantity > 0
            );
            
            this.lotOptions = [
              { label: 'Select Lot', value: null },
              ...filteredLots.map((lot: any) => ({
                label: `${lot.lotNo} (Available: ${lot.inHandQuantity})`,
                value: lot.id,
                lot: lot
              }))
            ];
            
            // Reset lot selection
            this.doForm.patchValue({ lotId: null }, { emitEvent: false });
            this.selectedLot = null;
            this.availableQuantity = 0;
          }
        });
    } else {
      this.lotOptions = [{ label: 'Select Lot', value: null }];
      this.selectedLot = null;
      this.availableQuantity = 0;
    }
  }

  private loadLotDetails(lotId: number): void {
    this.stockFacade.getStockLotById(lotId.toString())
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (lot) => {
          this.selectedLot = lot;
          this.availableQuantity = lot.inHandQuantity;
        }
      });
  }

  private validateQuantity(): void {
    const quantityControl = this.doForm.get('quantity');
    const quantity = quantityControl?.value || 0;

    if (this.availableQuantity > 0 && quantity > this.availableQuantity) {
      quantityControl?.setErrors({ 
        exceedsAvailable: true,
        max: this.availableQuantity 
      });
    } else if (quantityControl?.hasError('exceedsAvailable')) {
      // Clear the custom error if quantity is now valid
      const errors = { ...quantityControl.errors };
      delete errors['exceedsAvailable'];
      delete errors['max'];
      quantityControl.setErrors(Object.keys(errors).length > 0 ? errors : null);
    }
  }

  onSubmit(): void {
    if (this.doForm.invalid) {
      this.markFormGroupTouched(this.doForm);
      return;
    }

    if (!this.selectedLot || this.doForm.get('quantity')?.value > this.availableQuantity) {
      alert('Quantity exceeds available stock. Please adjust the quantity.');
      return;
    }

    this.isSubmitting = true;

    const formValue = this.doForm.getRawValue();
    const dto = {
      doNumber: formValue.doNumber,
      doDate: formValue.doDate,
      validityDays: formValue.validityDays,
      validityDate: formValue.validityDate,
      buyerId: formValue.buyerId,
      itemId: formValue.itemId,
      godownId: formValue.godownId,
      lotId: formValue.lotId,
      quantity: formValue.quantity,
      brokerId: formValue.brokerId,
      weightOption: formValue.weightOption,
      remarks: formValue.remarks
    };

    if (this.isEditMode && this.doId) {
      this.deliveryOrdersFacade.updateDeliveryOrder({ ...dto, id: this.doId })
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.isSubmitting = false;
            this.router.navigate(['/delivery-orders']);
          },
          error: () => {
            this.isSubmitting = false;
          }
        });
    } else {
      this.deliveryOrdersFacade.createDeliveryOrder(dto)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.isSubmitting = false;
            this.router.navigate(['/delivery-orders']);
          },
          error: () => {
            this.isSubmitting = false;
          }
        });
    }
  }

  onCancel(): void {
    this.router.navigate(['/delivery-orders']);
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.doForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.doForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'This field is required';
    }
    if (field?.hasError('min')) {
      return `Value must be at least ${field.errors?.['min'].min}`;
    }
    if (field?.hasError('exceedsAvailable')) {
      return `Quantity cannot exceed available stock (${field.errors?.['max']})`;
    }
    return '';
  }

  get showLotDetails(): boolean {
    return !!this.selectedLot;
  }

  get canSubmit(): boolean {
    return this.doForm.valid && !this.isSubmitting && this.availableQuantity >= (this.doForm.get('quantity')?.value || 0);
  }
}
