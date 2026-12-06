
import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ClaimService } from '../../services/claim.service';
import { Claim, CreateClaimRequest } from '../../services/claim';
import { PurchaseService } from '../../services/purchase.service';
import { Purchase } from '../../services/purchase';

@Component({
  selector: 'app-claims',
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './claims.html',
  styleUrl: './claims.css'
})
export class Claims implements OnInit {

  private claimService = inject(ClaimService);
  private purchaseService = inject(PurchaseService);
  private cdr = inject(ChangeDetectorRef);

  claims: Claim[] = [];
  purchases: Purchase[] = [];

  isLoading = false;
  isSubmitting = false;

  errorMessage = '';
  successMessage = '';

  showCreateForm = false;

  newClaim: CreateClaimRequest = {
    purchaseId: 0,
    claimType: 'Warranty',
    claimAgainst: 'Retailer',
    companyName: '',
    description: ''
  };

  ngOnInit(): void {
    this.loadClaims();
    this.loadPurchases();
  }

  loadClaims(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.claimService.getClaims().subscribe({
      next: (response) => {
        this.claims = response;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Claims error:', error);
        this.errorMessage = 'Could not load your claims.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadPurchases(): void {
    this.purchaseService.getPurchases().subscribe({
      next: (response) => {
        this.purchases = response;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Purchases error:', error);
        this.errorMessage = 'Could not load your purchases.';
        this.cdr.markForCheck();
      }
    });
  }

  openCreateForm(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.showCreateForm = true;
  }

  closeCreateForm(): void {
    this.showCreateForm = false;
    this.errorMessage = '';
  }

  createClaim(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.newClaim.purchaseId ||
      !this.newClaim.companyName.trim() ||
      !this.newClaim.description.trim()
    ) {
      this.errorMessage = 'Please complete all required fields.';
      return;
    }

    this.isSubmitting = true;

    this.claimService.createClaim(this.newClaim).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.showCreateForm = false;
        this.successMessage = 'Claim created successfully.';

        this.newClaim = {
          purchaseId: 0,
          claimType: 'Warranty',
          claimAgainst: 'Retailer',
          companyName: '',
          description: ''
        };

        this.loadClaims();
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Create claim error:', error);

        this.isSubmitting = false;
        this.errorMessage =
          error.error?.message || 'Could not create your claim.';

        this.cdr.markForCheck();
      }
    });
  }
}
