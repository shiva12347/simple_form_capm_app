namespace db;
using {cuid,managed} from '@sap/cds/common';
entity EmployeeForm: cuid,managed{
    firstName : String;
    lastName  : String;
    age : Integer;
    email : String(150);
    phoneNumber : Integer;
    designation : String(50);
    martialStatus : String;
    interestedCourses :array of String;
}