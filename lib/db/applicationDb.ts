import Dexie, { type Table } from "dexie";
import type { ApplicationState } from "@/types/application";

export type ApplicationRecord = {
  id: string;
  data: ApplicationState;
  updatedAt: Date;
};

export type AttachmentRecord = {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  category: string;
  blob: Blob;
  addedAt: Date;
};

class ApplicationDb extends Dexie {
  applications: Table<ApplicationRecord, string>;
  attachments: Table<AttachmentRecord, string>;

  constructor() {
    super("jlb-applications");

    this.version(1).stores({
      applications: "id,updatedAt",
    });

    this.version(2).stores({
      applications: "id,updatedAt",
      attachments: "id,fileName,category,addedAt",
    });
    this.applications = this.table("applications");
    this.attachments = this.table("attachments");
  }
}

export const applicationDb = new ApplicationDb();
