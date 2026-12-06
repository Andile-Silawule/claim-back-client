export interface Claim {
  id: number;
  claimReference: string;
  purchaseId: number;
  claimType: string;
  claimAgainst: string;
  companyName: string;
  description: string;
  status: string;
  outcome: string | null;
  dateReported: string;
  createdAt: string;
  updatedAt: string | null;
}

export interface CreateClaimRequest {
  purchaseId: number;
  claimType: string;
  claimAgainst: string;
  companyName: string;
  description: string;
}

export interface UpdateClaimStatusRequest {
  status: string;
}


export interface ClaimActivity {
  id: number;
  claimId: number;
  oldStatus: string | null;
  newStatus: string;
  description: string;
  changedBy: string;
  createdAt: string;
}
