import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Claim, ClaimDocument } from './schemas/claim.schema';

@Injectable()
export class ClaimsService {
  constructor(
    @InjectModel(Claim.name) private claimModel: Model<ClaimDocument>,
  ) {}

  // Get all claims
  async findAll(): Promise<Claim[]> {
    return this.claimModel.find().exec();
  }

  // Get claim by ID
  async findById(id: string): Promise<Claim | null> {
    return this.claimModel.findById(id).exec();
  }

  // Get claim by claim number
  async findByClaimNumber(claimNumber: string): Promise<Claim | null> {
    return this.claimModel.findOne({ claimNumber }).exec();
  }

  // Create a new claim
  async create(claim: Claim): Promise<Claim> {
    const newClaim = new this.claimModel(claim);
    return newClaim.save();
  }

  // Update an existing claim
  async update(id: string, claim: Partial<Claim>): Promise<Claim | null> {
    return this.claimModel.findByIdAndUpdate(id, claim, { new: true }).exec();
  }

  // Delete a claim
  async delete(id: string): Promise<Claim | null> {
    return this.claimModel.findByIdAndDelete(id).exec();
  }

  //Submit claim for payment
  async submitForPayment(claimId: string, paymentData: any): Promise<Claim> {
    const claim = await this.claimModel.findById(claimId);

    if (!claim) {
      throw new NotFoundException("Claim not found");
    }

    //Update the claim along with the paymet data
    const updatedClaim = await this.claimModel.findByIdAndUpdate(
      claimId,
      {
        status: 'Submitted for Payment',
        invoiceAmount: paymentData.invoiceAmount,
        invoiceNumber: paymentData.invoiceNumber,
        invoiceDate: paymentData.invoiceDate,
        repairFacility: paymentData.repairFacility,
        paymentMethod: paymentData.paymentMethod,
        submittedDate: new Date(),
      },
      { new: true }
    );

    //check if the update was successful or not
    if (!updatedClaim) {
      throw new NotFoundException("Failed to submit claim for payment");
    }
    return updatedClaim;
  }
}
