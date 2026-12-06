
import {
  Component,
  inject,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  CommonModule,
  DatePipe
} from '@angular/common';

import { HttpErrorResponse } from '@angular/common/http';

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

import { FormsModule } from '@angular/forms';

import { ClaimService } from '../../services/claim.service';

import {
  Claim,
  ClaimActivity
} from '../../services/claim';

@Component({
  selector: 'app-claim-details',
  imports: [
    CommonModule,
    DatePipe,
    RouterLink,
    FormsModule
  ],
  templateUrl: './claim-details.html',
  styleUrl: './claim-details.css'
})
export class ClaimDetails implements OnInit {

  private route = inject(ActivatedRoute);
  private claimService = inject(ClaimService);
  private cdr = inject(ChangeDetectorRef);

  claim: Claim | null = null;
  activities: ClaimActivity[] = [];

  statuses: string[] = [
    'Submitted',
    'UnderReview',
    'Approved',
    'Rejected',
    'Resolved'
  ];

  selectedStatus = '';

  isLoading = false;
  isLoadingActivities = false;
  isUpdatingStatus = false;

  errorMessage = '';
  activityError = '';
  statusError = '';
  successMessage = '';

  private claimId = 0;

  ngOnInit(): void {
    this.claimId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    if (!Number.isInteger(this.claimId) || this.claimId <= 0) {
      this.errorMessage = 'Invalid claim ID.';
      return;
    }

    this.loadClaim();
    this.loadActivities();
  }

  loadClaim(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.claimService.getClaimById(this.claimId).subscribe({
      next: (response: Claim) => {
        this.claim = response;
        this.selectedStatus = response.status;
        this.isLoading = false;

        this.cdr.markForCheck();
      },

      error: (error: HttpErrorResponse) => {
        console.error('Claim details error:', error);

        this.errorMessage = 'Could not load this claim.';
        this.isLoading = false;

        this.cdr.markForCheck();
      }
    });
  }

  loadActivities(): void {
    this.isLoadingActivities = true;
    this.activityError = '';

    this.claimService.getClaimActivities(this.claimId).subscribe({
      next: (response: ClaimActivity[]) => {
        this.activities = response;
        this.isLoadingActivities = false;

        this.cdr.markForCheck();
      },

      error: (error: HttpErrorResponse) => {
        console.error('Claim activities error:', error);

        this.activityError =
          'Could not load the claim activity history.';

        this.isLoadingActivities = false;

        this.cdr.markForCheck();
      }
    });
  }

  updateStatus(): void {
    if (!this.claim || !this.selectedStatus) {
      return;
    }

    if (this.selectedStatus === this.claim.status) {
      this.statusError = 'Select a different status.';
      return;
    }

    this.isUpdatingStatus = true;
    this.statusError = '';
    this.successMessage = '';

    this.claimService.updateClaimStatus(
      this.claimId,
      { status: this.selectedStatus }
    ).subscribe({
      next: () => {
        this.isUpdatingStatus = false;

        this.successMessage =
          'Claim status updated successfully.';

        this.loadClaim();
        this.loadActivities();

        this.cdr.markForCheck();
      },

      error: (error: HttpErrorResponse) => {
        console.error('Status update error:', error);

        this.isUpdatingStatus = false;

        this.statusError =
          error.error?.message ||
          'Could not update the claim status.';

        this.cdr.markForCheck();
      }
    });
  }
}
