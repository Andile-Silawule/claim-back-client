
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { PurchaseService } from '../../services/purchase.service';

import {
  Purchase,
  CreatePurchaseRequest,
  PurchaseDocument
} from '../../services/purchase';

@Component({
  selector: 'app-purchases',
  imports: [CommonModule, FormsModule, RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './purchases.html',
  styleUrl: './purchases.css'
})
export class Purchases implements OnInit {
  private purchaseService = inject(PurchaseService);
  private cdr = inject(ChangeDetectorRef);

  purchases: Purchase[] = [];
  archivedPurchases: Purchase[] = [];
  documents: PurchaseDocument[] = [];

  searchTerm = '';
  activeTab: 'active' | 'archived' = 'active';

  showForm = false;
  isEditing = false;
  editingId: number | null = null;

  selectedPurchase: Purchase | null = null;

  isLoading = false;
  isSaving = false;
  errorMessage = '';
  successMessage = '';

  selectedFile: File | null = null;

  form = {
    productName: '',
    retailer: '',
    purchaseDate: '',
    purchasePrice: 0,
    warrantyDurationMonths: 12,
    returnDeadline: ''
  };

  ngOnInit(): void {
    this.loadPurchases();
  }

  get displayedPurchases(): Purchase[] {
    const source = this.activeTab === 'active'
      ? this.purchases
      : this.archivedPurchases;

    const search = this.searchTerm.toLowerCase().trim();

    if (!search) {
      return source;
    }

    return source.filter(purchase =>
      purchase.productName.toLowerCase().includes(search) ||
      purchase.retailer.toLowerCase().includes(search)
    );
  }

  loadPurchases(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.purchaseService.getPurchases().subscribe({
      next: (response) => {
        this.purchases = response;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Purchases error:', error);
        this.errorMessage = 'Could not load your purchases.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });

    this.purchaseService.getArchivedPurchases().subscribe({
      next: (response) => {
        this.archivedPurchases = response;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Archived purchases error:', error);
      }
    });
  }

  openAddForm(): void {
    this.resetForm();
    this.isEditing = false;
    this.editingId = null;
    this.showForm = true;
  }

  openEditForm(purchase: Purchase): void {
    this.form = {
      productName: purchase.productName,
      retailer: purchase.retailer,
      purchaseDate: purchase.purchaseDate.substring(0, 10),
      purchasePrice: purchase.purchasePrice,
      warrantyDurationMonths: purchase.warrantyDurationMonths,
      returnDeadline: purchase.returnDeadline
        ? purchase.returnDeadline.substring(0, 10)
        : ''
    };

    this.editingId = purchase.id;
    this.isEditing = true;
    this.showForm = true;
    this.errorMessage = '';
  }

  savePurchase(): void {
    this.errorMessage = '';
    this.successMessage = '';

    const request: CreatePurchaseRequest = {
      productName: this.form.productName,
      retailer: this.form.retailer,
      purchaseDate: this.form.purchaseDate,
      purchasePrice: Number(this.form.purchasePrice),
      warrantyDurationMonths: Number(this.form.warrantyDurationMonths),
      returnDeadline: this.form.returnDeadline || null
    };

    this.isSaving = true;

    const operation = this.isEditing && this.editingId !== null
      ? this.purchaseService.updatePurchase(this.editingId, request)
      : this.purchaseService.createPurchase(request);

    operation.subscribe({
      next: () => {
        this.isSaving = false;
        this.showForm = false;
        this.successMessage = this.isEditing
          ? 'Purchase updated successfully.'
          : 'Purchase added successfully.';

        this.loadPurchases();
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Save purchase error:', error);
        this.errorMessage =
          error.error?.message || 'Could not save the purchase.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  cancelForm(): void {
    this.showForm = false;
    this.resetForm();
  }

  resetForm(): void {
    this.form = {
      productName: '',
      retailer: '',
      purchaseDate: '',
      purchasePrice: 0,
      warrantyDurationMonths: 12,
      returnDeadline: ''
    };
  }

  archivePurchase(purchase: Purchase): void {
    if (!confirm(`Archive ${purchase.productName}?`)) {
      return;
    }

    this.purchaseService.archivePurchase(purchase.id).subscribe({
      next: () => {
        this.successMessage = 'Purchase archived successfully.';
        this.loadPurchases();
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Archive error:', error);
        this.errorMessage = 'Could not archive this purchase.';
        this.cdr.markForCheck();
      }
    });
  }

  restorePurchase(purchase: Purchase): void {
    this.purchaseService.restorePurchase(purchase.id).subscribe({
      next: () => {
        this.successMessage = 'Purchase restored successfully.';
        this.loadPurchases();
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Restore error:', error);
        this.cdr.markForCheck();
      }
    });
  }

  viewDocuments(purchase: Purchase): void {
    this.selectedPurchase = purchase;
    this.documents = [];

    this.purchaseService.getDocuments(purchase.id).subscribe({
      next: (response) => {
        this.documents = response;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Documents error:', error);
        this.errorMessage = 'Could not load purchase documents.';
        this.cdr.markForCheck();
      }
    });
  }

  closeDocuments(): void {
    this.selectedPurchase = null;
    this.documents = [];
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] ?? null;
  }

  uploadDocument(): void {
    if (!this.selectedPurchase || !this.selectedFile) {
      return;
    }

    this.purchaseService.uploadDocument(
      this.selectedPurchase.id,
      this.selectedFile
    ).subscribe({
      next: () => {
        this.selectedFile = null;
        this.viewDocuments(this.selectedPurchase!);
        this.successMessage = 'Document uploaded successfully.';
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Upload error:', error);
        this.errorMessage =
          error.error?.message || 'Could not upload the document.';
        this.cdr.markForCheck();
      }
    });
  }

  downloadDocument(purchaseDocument: PurchaseDocument): void {
    this.purchaseService.downloadDocument(purchaseDocument.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = window.document.createElement('a');

        link.href = url;
        link.download = purchaseDocument.fileName;
        link.click();

        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Download error:', error);
        this.errorMessage = 'Could not download this document.';
        this.cdr.markForCheck();
      }
    });
  }

  setTab(tab: 'active' | 'archived'): void {
    this.activeTab = tab;
    this.searchTerm = '';
  }
}
