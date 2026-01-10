namespace InventoryManagement.Domain.Enums;

public enum BookingStatus
{
    TTPayable = 1,
    WaitingForDocuments = 2,
    BankInProcess = 3,
    CustomsInProcess = 4,
    GateOutCleared = 5,
    Cancelled = 6
}
