import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { BookingsFacade } from '../../services/bookings.facade';
import { 
  Booking, 
  BookingStatus, 
  BookingStatusConfig,
  CreateBookingRequest,
  UpdateBookingRequest
} from '../../../../shared/models/booking.model';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.scss']
})
export class BookingFormComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  bookingForm!: FormGroup;
  loading$ = this.bookingsFacade.loading$;
  isEditMode = false;
  bookingId: string | null = null;
  isMobile = false;
  
  // Section collapse state for mobile
  sectionsCollapsed = {
    basic: false,
    shipment: false,
    commercial: false,
    documents: false,
    status: false
  };

  // Dropdown options (will be loaded from master data API)
  companyOptions: any[] = [];
  partyOptions: any[] = [];
  countryOptions: any[] = [];
  shippingLineOptions: any[] = [];
  agentOptions: any[] = [];
  bankOptions: any[] = [];
  
  // Status options
  statusOptions = Object.keys(BookingStatus).map(key => ({
    label: BookingStatusConfig[key as BookingStatus]?.label || key,
    value: key,
    severity: BookingStatusConfig[key as BookingStatus]?.severity
  }));

  // Booking for options
  bookingForOptions = [
    { label: 'Import', value: 'Import' },
    { label: 'Export', value: 'Export' },
    { label: 'Local', value: 'Local' }
  ];

  constructor(
    private fb: FormBuilder,
    private bookingsFacade: BookingsFacade,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.checkMobile();
    window.addEventListener('resize', () => this.checkMobile());
    
    // Check if edit mode
    this.bookingId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.bookingId;
    
    this.initForm();
    this.loadMasterData();
    
    if (this.isEditMode && this.bookingId) {
      this.loadBooking(this.bookingId);
    }
    
    // Setup auto-calculations
    this.setupAutoCalculations();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private checkMobile(): void {
    this.isMobile = window.innerWidth < 768;
  }

  private initForm(): void {
    this.bookingForm = this.fb.group({
      // Section A: Basic Information
      companyId: [null, Validators.required],
      shippingLine: ['', Validators.required],
      countryId: [null, Validators.required],
      partyId: [null, Validators.required],
      bookingFor: ['Import', Validators.required],
      
      // Section B: Shipment/Container Details
      blNumber: ['', Validators.required],
      blDate: [null],
      invoiceNumber: ['', Validators.required],
      invoiceDate: [null],
      containerNumber: ['', Validators.required],
      containerSize: [''],
      sealNumber: [''],
      bookingDate: [new Date(), Validators.required],
      arrivalDate: [null],
      gateOutDate: [null],
      
      // Section C: Commercial/Financial
      weight: [null, [Validators.required, Validators.min(0)]],
      price: [null, [Validators.required, Validators.min(0)]],
      totalAmount: [{ value: null, disabled: true }],
      advanceAmount: [null, Validators.min(0)],
      advancePaid: [null, Validators.min(0)],
      remainingAdvance: [{ value: null, disabled: true }],
      commission: [null, Validators.min(0)],
      
      // Section D: Document Charges
      docWeight: [null, Validators.min(0)],
      docPerTonAmount: [null, Validators.min(0)],
      docTotalAmount: [{ value: null, disabled: true }],
      
      // Section E: Banking & Agent
      agentId: [null],
      bankId: [null],
      ttAmount: [null, Validators.min(0)],
      ttDate: [null],
      
      // Status
      status: [BookingStatus.TTPayable, Validators.required],
      
      // Additional
      remarks: ['']
    });
  }

  private setupAutoCalculations(): void {
    // Auto-calculate Total Amount = Weight × Price
    this.bookingForm.get('weight')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateTotalAmount());
    
    this.bookingForm.get('price')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateTotalAmount());
    
    // Auto-calculate Remaining Advance = Advance Amount - Advance Paid
    this.bookingForm.get('advanceAmount')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateRemainingAdvance());
    
    this.bookingForm.get('advancePaid')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateRemainingAdvance());
    
    // Auto-calculate Doc Total Amount = Doc Weight × Doc Per Ton Amount
    this.bookingForm.get('docWeight')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateDocTotalAmount());
    
    this.bookingForm.get('docPerTonAmount')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.calculateDocTotalAmount());
  }

  private calculateTotalAmount(): void {
    const weight = this.bookingForm.get('weight')?.value || 0;
    const price = this.bookingForm.get('price')?.value || 0;
    const totalAmount = weight * price;
    this.bookingForm.get('totalAmount')?.setValue(totalAmount, { emitEvent: false });
  }

  private calculateRemainingAdvance(): void {
    const advanceAmount = this.bookingForm.get('advanceAmount')?.value || 0;
    const advancePaid = this.bookingForm.get('advancePaid')?.value || 0;
    const remainingAdvance = advanceAmount - advancePaid;
    this.bookingForm.get('remainingAdvance')?.setValue(remainingAdvance, { emitEvent: false });
  }

  private calculateDocTotalAmount(): void {
    const docWeight = this.bookingForm.get('docWeight')?.value || 0;
    const docPerTonAmount = this.bookingForm.get('docPerTonAmount')?.value || 0;
    const docTotalAmount = docWeight * docPerTonAmount;
    this.bookingForm.get('docTotalAmount')?.setValue(docTotalAmount, { emitEvent: false });
  }

  private loadMasterData(): void {
    // TODO: Load from master data API
    // For now, using placeholder data
    this.companyOptions = [];
    this.partyOptions = [];
    this.countryOptions = [];
    this.shippingLineOptions = [];
    this.agentOptions = [];
    this.bankOptions = [];
  }

  private loadBooking(id: string): void {
    this.bookingsFacade.getBookingById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (booking: Booking) => {
          if (booking) {
            this.patchFormValues(booking);
          }
        },
        error: () => {
          this.router.navigate(['/bookings']);
        }
      });
  }

  private patchFormValues(booking: Booking): void {
    this.bookingForm.patchValue({
      companyId: booking.companyId,
      shippingLine: booking.shippingLine,
      countryId: booking.countryId,
      partyId: booking.partyId,
      bookingFor: booking.bookingFor,
      blNumber: booking.blNumber,
      blDate: booking.blDate ? new Date(booking.blDate) : null,
      invoiceNumber: booking.invoiceNumber,
      invoiceDate: booking.invoiceDate ? new Date(booking.invoiceDate) : null,
      containerNumber: booking.containerNumber,
      containerSize: booking.containerSize,
      sealNumber: booking.sealNumber,
      bookingDate: booking.bookingDate ? new Date(booking.bookingDate) : new Date(),
      arrivalDate: booking.arrivalDate ? new Date(booking.arrivalDate) : null,
      gateOutDate: booking.gateOutDate ? new Date(booking.gateOutDate) : null,
      weight: booking.weight,
      price: booking.price,
      advanceAmount: booking.advanceAmount,
      advancePaid: booking.advancePaid,
      commission: booking.commission,
      docWeight: booking.docWeight,
      docPerTonAmount: booking.docPerTonAmount,
      agentId: booking.agentId,
      bankId: booking.bankId,
      ttAmount: booking.ttAmount,
      ttDate: booking.ttDate ? new Date(booking.ttDate) : null,
      status: booking.status,
      remarks: booking.remarks
    });
  }

  toggleSection(section: keyof typeof this.sectionsCollapsed): void {
    this.sectionsCollapsed[section] = !this.sectionsCollapsed[section];
  }

  onSubmit(): void {
    if (this.bookingForm.invalid) {
      this.markFormGroupTouched(this.bookingForm);
      return;
    }

    const formValue = this.bookingForm.getRawValue();
    
    if (this.isEditMode && this.bookingId) {
      const updateRequest: UpdateBookingRequest = {
        ...formValue,
        id: this.bookingId
      };
      this.bookingsFacade.updateBooking(this.bookingId, updateRequest);
    } else {
      const createRequest: CreateBookingRequest = formValue;
      this.bookingsFacade.createBooking(createRequest);
    }
    
    this.router.navigate(['/bookings']);
  }

  onSaveAndClose(): void {
    this.onSubmit();
  }

  onCancel(): void {
    if (this.bookingForm.dirty) {
      if (confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        this.router.navigate(['/bookings']);
      }
    } else {
      this.router.navigate(['/bookings']);
    }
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
    const field = this.bookingForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.bookingForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return 'This field is required';
      if (field.errors['min']) return `Minimum value is ${field.errors['min'].min}`;
      if (field.errors['max']) return `Maximum value is ${field.errors['max'].max}`;
    }
    return '';
  }
}
