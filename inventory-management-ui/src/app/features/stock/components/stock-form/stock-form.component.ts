import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { StockFacade } from '../../services/stock.facade';
import { CreateStockLotDto } from '../../../../core/services/api/stock-api.service';

@Component({
  selector: 'app-stock-form',
  templateUrl: './stock-form.component.html',
  styleUrls: ['./stock-form.component.scss']
})
export class StockFormComponent implements OnInit, OnDestroy {
  stockForm!: FormGroup;
  isEditMode = false;
  stockLotId?: number;
  lotId?: string;
  isMobile = window.innerWidth < 768;
  isSubmitting = false;
  loading$ = this.stockFacade.loading$;
  
  private destroy$ = new Subject<void>();

  godownOptions = [
    { label: 'Select Godown', value: null },
    { label: 'Godown A', value: '1' },
    { label: 'Godown B', value: '2' },
    { label: 'Godown C', value: '3' }
  ];

  itemOptions = [
    { label: 'Select Item', value: null },
    { label: 'Rice', value: '1' },
    { label: 'Wheat', value: '2' },
    { label: 'Sugar', value: '3' }
  ];

  packingOptions = [
    { label: 'CTN', value: 'CTN' },
    { label: 'Bag', value: 'Bag' }
  ];

  constructor(
    private fb: FormBuilder,
    private stockFacade: StockFacade,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.checkEditMode();
    this.setupFormListeners();
    this.checkForPrefillData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeForm(): void {
    this.stockForm = this.fb.group({
      lotNo: ['', Validators.required],
      entryDate: [new Date(), Validators.required],
      godownId: [null, Validators.required],
      itemId: [null, Validators.required],
      itemDescription: [''],
      initialBalance: [0, [Validators.required, Validators.min(0)]],
      initialWeight: [0, Validators.min(0)],
      packing: ['CTN', Validators.required],
      packingType: [''],
      rate: [0, [Validators.required, Validators.min(0)]],
      rateCount: [0, Validators.min(0)],
      ratePerKg: [0, Validators.min(0)],
      comments: ['']
    });
  }

  private checkEditMode(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.lotId = id;
      this.isEditMode = true;
      this.loadStockLot(id);
    }
  }

  private loadStockLot(id: string): void {
    this.stockFacade.getStockLotById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (lot) => {
          this.stockForm.patchValue({
            lotNo: lot.lotNo,
            entryDate: new Date(lot.entryDate),
            godownId: lot.godownId,
            itemId: lot.itemId,
            itemDescription: lot.itemDescription,
            initialBalance: lot.initialBalance,
            initialWeight: lot.initialWeight,
            packing: lot.packing,
            packingType: lot.packingType,
            rate: lot.rate,
            rateCount: lot.rateCount,
            ratePerKg: lot.ratePerKg,
            comments: lot.comments
          });
        },
        error: () => {
          this.router.navigate(['/stock']);
        }
      });
  }

  private setupFormListeners(): void {
    // Auto-calculate total amount when rate or initial balance changes
    this.stockForm.get('rate')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateTotalAmount());

    this.stockForm.get('initialBalance')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateTotalAmount());

    this.stockForm.get('ratePerKg')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateTotalAmount());

    this.stockForm.get('initialWeight')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateTotalAmount());
  }

  private checkForPrefillData(): void {
    // Check for prefill data from query params (e.g., from Booking "Gate Out Cleared")
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        if (params['bookingId']) {
          // Prefill from booking data
          if (params['lotNo']) this.stockForm.patchValue({ lotNo: params['lotNo'] });
          if (params['godownId']) this.stockForm.patchValue({ godownId: params['godownId'] });
          if (params['itemId']) this.stockForm.patchValue({ itemId: params['itemId'] });
          if (params['quantity']) this.stockForm.patchValue({ initialBalance: +params['quantity'] });
        }
      });
  }

  get totalAmount(): number {
    const rate = this.stockForm.get('rate')?.value || 0;
    const initialBalance = this.stockForm.get('initialBalance')?.value || 0;
    const ratePerKg = this.stockForm.get('ratePerKg')?.value || 0;
    const initialWeight = this.stockForm.get('initialWeight')?.value || 0;

    // Calculate based on rate × initialBalance OR ratePerKg × initialWeight
    if (ratePerKg > 0 && initialWeight > 0) {
      return ratePerKg * initialWeight;
    }
    return rate * initialBalance;
  }

  private calculateTotalAmount(): void {
    // This is just for display, actual calculation happens in getter
    // Force change detection
    this.stockForm.updateValueAndValidity({ emitEvent: false });
  }

  onSubmit(): void {
    if (this.stockForm.invalid) {
      this.markFormGroupTouched(this.stockForm);
      return;
    }

    const formValue = this.stockForm.value;
    const dto: CreateStockLotDto = {
      lotNo: formValue.lotNo,
      entryDate: formValue.entryDate,
      godownId: formValue.godownId,
      itemId: formValue.itemId,
      itemDescription: formValue.itemDescription,
      initialBalance: formValue.initialBalance,
      initialWeight: formValue.initialWeight,
      packing: formValue.packing,
      packingType: formValue.packingType,
      rate: formValue.rate,
      rateCount: formValue.rateCount,
      ratePerKg: formValue.ratePerKg,
      comments: formValue.comments
    };

    if (this.isEditMode && this.lotId) {
      this.stockFacade.updateStockLot({ ...dto, id: this.lotId })
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.router.navigate(['/stock']);
          }
        });
    } else {
      this.stockFacade.createStockLot(dto)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.router.navigate(['/stock']);
          }
        });
    }
  }

  onCancel(): void {
    this.router.navigate(['/stock']);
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
    const field = this.stockForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.stockForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'This field is required';
    }
    if (field?.hasError('min')) {
      return 'Value must be greater than or equal to 0';
    }
    return '';
  }

  getTotalAmount(): number {
    return this.totalAmount;
  }
}
