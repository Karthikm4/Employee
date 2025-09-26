export class Employee {
  id: number;
  firstName: string;
  lastName: string;
  emailId: string;
  joinedOn: string;   // LocalDate comes as ISO string (e.g., "2025-09-26")
  status: string;     // "ACTIVE" or "INACTIVE"

  constructor(
    id: number,
    firstName: string,
    lastName: string,
    emailId: string,
    joinedOn: string,
    status: string
  ) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.emailId = emailId;
    this.joinedOn = joinedOn;
    this.status = status;
  }
}
