import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ClaimsService } from './claims.service';
import { Claim } from './schemas/claim.schema';

@Controller('claims')
export class ClaimsController {
  constructor(private readonly claimsService: ClaimsService) {}

  @Get()
  async getAllClaims(): Promise<Claim[]> {
    return this.claimsService.findAll();
  }

  @Get(':id')
  async getClaim(@Param('id') id: string): Promise<Claim | null> {
    return this.claimsService.findById(id);
  }

  @Get('number/:claimNumber')
  async getClaimByNumber(@Param('claimNumber') claimNumber: string): Promise<Claim | null> {
    return this.claimsService.findByClaimNumber(claimNumber);
  }

  @Post()
  async createClaim(@Body() claim: Claim): Promise<Claim> {
    return this.claimsService.create(claim);
  }

  @Put(':id')
  async updateClaim(@Param('id') id: string, @Body() claim: Partial<Claim>): Promise<Claim | null> {
    return this.claimsService.update(id, claim);
  }

  @Delete(':id')
  async deleteClaim(@Param('id') id: string): Promise<Claim | null> {
    return this.claimsService.delete(id);
  }

  //Payment Submission API 
  @Put(':id/submit-payment')
  async submitForPayment(
    @Param('id') id: string,
    @Body() paymentData: any
  ): Promise<Claim> {
    return this.claimsService.submitForPayment(id, paymentData);
  }
}