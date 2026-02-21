import { BillingRecord } from "../types/llm";

export interface BillingRepository {
  save(record: BillingRecord): BillingRecord;
}

export class InMemoryBillingRepository implements BillingRepository {
  private readonly records: BillingRecord[] = [];

  save(record: BillingRecord): BillingRecord {
    this.records.push(record);
    return record;
  }
}
