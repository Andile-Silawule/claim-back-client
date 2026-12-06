export interface Purchase {
  id: number;
  productName: string;
  retailer: string;
  purchaseDate: string;
  purchasePrice: number;
  warrantyDurationMonths: number;
  warrantyEndDate: string;
  returnDeadline: string | null;
  isArchived: boolean;
}

export interface CreatePurchaseRequest {
  productName: string;
  retailer: string;
  purchaseDate: string;
  purchasePrice: number;
  warrantyDurationMonths: number;
  returnDeadline: string | null;
}

export interface PurchaseDocument {
  id: number;
  purchaseId: number;
  fileName: string;
  contentType: string;
  fileSize: number;
  uploadedAt: string;
}