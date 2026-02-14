interface IPayment {
    processPayment(): void;
}

abstract class Payment implements IPayment {
    constructor(protected readonly amount: number) {}

    abstract validateAccount(): boolean;
    abstract executeTransaction(): void;

    processPayment(): void {
        console.log(`--- Starting payment process for $${this.amount} ---`);

        if (!this.validateAccount()) {
            throw new Error("Validation failed: Payment credentials are not valid.");
        }

        this.executeTransaction();
        console.log("Status: Payment successful!\n");
    }
}

class DebitCard extends Payment {
    constructor(amount: number, private cardNumber: string) {
        super(amount);
    }

    validateAccount(): boolean {
        return this.cardNumber.length === 16;
    }

    executeTransaction(): void {
        console.log(`Action: Charging Debit Card (****${this.cardNumber.slice(-4)})`);
    }
}

class PayPal extends Payment {
    constructor(amount: number, private email: string) {
        super(amount);
    }

    validateAccount(): boolean {
        return this.email.includes("@");
    }

    executeTransaction(): void {
        console.log(`Action: Redirecting to PayPal for: ${this.email}`);
    }
}

const myPayments: IPayment[] = [
    new DebitCard(100, "1234567812345678"),
    new PayPal(50, "invalid-email"),
    new DebitCard(20, "123")
];

myPayments.forEach((p, index) => {
    try {
        p.processPayment();
    } catch (error: any) {
        console.error(`Error in transaction ${index + 1}: ${error.message}`);
        console.log("-----------------------------------\n");
    }
});