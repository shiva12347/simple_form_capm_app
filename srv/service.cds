using {db} from '../db/schema';

service SimpleTableService{
    entity EmployeeForm as projection on db.EmployeeForm;
}