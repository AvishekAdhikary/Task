// backend/src/claims/schemas/claim.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class AmountBreakdown extends Document {
  @Prop({ default: 0 })
  parts: number;

  @Prop({ default: 0 })
  labor: number;

  @Prop({ default: 0 })
  diagnostics: number;

  @Prop({ default: 0 })
  tax: number;

  @Prop({ default: 0 })
  other: number;
}

export const AmountBreakdownSchema = SchemaFactory.createForClass(AmountBreakdown);

@Schema()
export class CustomerInfo extends Document {
  @Prop()
  name: string;

  @Prop()
  contract: string;

  @Prop({ default: 0 })
  deductible: number;

  @Prop()
  term: string;

  @Prop({ default: 0 })
  totalClaims: number;
}

export const CustomerInfoSchema = SchemaFactory.createForClass(CustomerInfo);

@Schema()
export class RepairDetails extends Document {
  @Prop()
  facility: string;

  @Prop()
  description: string;

  @Prop()
  date: string;
}

export const RepairDetailsSchema = SchemaFactory.createForClass(RepairDetails);

@Schema({ timestamps: true })
export class Claim extends Document {
  @Prop({ required: true, unique: true })
  claimNumber: string;

  @Prop({ required: true })
  claimType: string;

  @Prop({ required: true })
  clientName: string;

  @Prop({ required: true })
  assignedTo: string;

  @Prop({ default: 'Draft' })
  status: string;

  @Prop({ default: 0 })
  totalAmount: number;

  @Prop({ type: AmountBreakdownSchema, default: () => ({}) })
  amountBreakdown: AmountBreakdown;

  @Prop({ type: CustomerInfoSchema })
  customer: CustomerInfo;

  @Prop({ type: RepairDetailsSchema })
  repairDetails: RepairDetails;

  @Prop({ default: [] })
  invoiceFiles: string[];

  @Prop()
  paymentMethod: string;

  @Prop({ default: false })
  isSubmitted: boolean;

  @Prop()
  submissionDate: string;
}

export const ClaimSchema = SchemaFactory.createForClass(Claim);

// ✅ Export the ClaimDocument type
export type ClaimDocument = Claim & Document;