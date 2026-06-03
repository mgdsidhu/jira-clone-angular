import { Component, OnInit, EventEmitter, Inject } from '@angular/core';
import { NzModalRef, NZ_MODAL_DATA } from 'ng-zorro-antd/modal';
import { DeleteIssueModel } from '@trungk18/interface/ui-model/delete-issue-model';

@Component({
  selector: 'issue-delete-modal',
  templateUrl: './issue-delete-modal.component.html',
  styleUrls: ['./issue-delete-modal.component.scss']
})
export class IssueDeleteModalComponent implements OnInit {
  issueId: string;
  onDelete: EventEmitter<DeleteIssueModel>;

  constructor(
    private _modalRef: NzModalRef,
    @Inject(NZ_MODAL_DATA) private modalData: any
  ) {
    this.issueId = this.modalData.issueId;
    this.onDelete = this.modalData.onDelete;
  }

  ngOnInit(): void {}

  deleteIssue() {
    this.onDelete.emit(new DeleteIssueModel(this.issueId, this._modalRef));
  }

  closeModal() {
    this._modalRef.close();
  }
}
