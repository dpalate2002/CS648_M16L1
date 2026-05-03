import React from 'react';
import { Table, Button, Modal, Container } from 'react-bootstrap';
import EmployeeFilter from './EmployeeFilter.jsx';
import EmployeeAdd from './EmployeeAdd.jsx';

class EmployeeRow extends React.Component {
    constructor(props) {
        super(props);
        this.state = { modalVisible: false };
        this.toggleModal = this.toggleModal.bind(this);
        this.handleConfirmDelete = this.handleConfirmDelete.bind(this);
    }

    toggleModal() {
        this.setState({ modalVisible: !this.state.modalVisible });
    }

    handleConfirmDelete() {
        this.props.deleteEmployee(this.props.employee.id);
        this.toggleModal();
    }

    render() {
        const employee = this.props.employee;
        return (
            <tr>
                <td>{employee.name}</td>
                <td>{employee.extension}</td>
                <td>{employee.email}</td>
                <td>{employee.title}</td>
                <td>{employee.dateHired ? employee.dateHired.toDateString() : ''}</td>
                <td>{employee.currentlyEmployed ? 'Yes' : 'No'}</td>
                <td>
                    <Button variant="danger" size="sm" onClick={this.toggleModal}>X</Button>
                    <Modal show={this.state.modalVisible} onHide={this.toggleModal}>
                        <Modal.Header closeButton>
                            <Modal.Title>Delete Employee?</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            Are you sure you want to delete this employee?
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="danger" onClick={this.toggleModal}>Cancel</Button>
                            <Button variant="success" onClick={this.handleConfirmDelete}>Yes</Button>
                        </Modal.Footer>
                    </Modal>
                </td>
            </tr>
        );
    }
}

function EmployeeTable(props) {
    const employeeRows = props.employees.map(employee =>
        <EmployeeRow key={employee.id} employee={employee} deleteEmployee={props.deleteEmployee} />
    );
    return (
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Extension</th>
                    <th>Email</th>
                    <th>Title</th>
                    <th>Date Hired</th>
                    <th>Currently Employed?</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {employeeRows}
            </tbody>
        </Table>
    );
}

export default class EmployeeList extends React.Component {
    constructor() {
        super();
        this.state = { employees: [] };
        this.createEmployee = this.createEmployee.bind(this);
        this.deleteEmployee = this.deleteEmployee.bind(this);
    }

    componentDidMount() {
        this.loadData();
    }

    loadData() {
        setTimeout(() => {
            const initialEmployees = [
                {
                    id: 1,
                    name: 'John Doe',
                    extension: '1234',
                    email: 'john@example.com',
                    title: 'Software Engineer',
                    dateHired: new Date('2020-01-15'),
                    currentlyEmployed: true
                },
                {
                    id: 2,
                    name: 'Jane Smith',
                    extension: '5678',
                    email: 'jane@example.com',
                    title: 'Product Manager',
                    dateHired: new Date('2019-06-22'),
                    currentlyEmployed: true
                },
                {
                    id: 3,
                    name: 'Bob Johnson',
                    extension: '9012',
                    email: 'bob@example.com',
                    title: 'Designer',
                    dateHired: new Date('2021-03-10'),
                    currentlyEmployed: false
                }
            ];
            this.setState({ employees: initialEmployees });
        }, 500);
    }

    createEmployee(employee) {
        employee.id = this.state.employees.length + 1;
        const newEmployees = this.state.employees.slice();
        newEmployees.push(employee);
        this.setState({ employees: newEmployees });
    }

    deleteEmployee(id) {
        const newEmployees = this.state.employees.filter(emp => emp.id !== id);
        this.setState({ employees: newEmployees });
    }

    render() {
        return (
            <Container className="mt-4">
                <h1>Employee Management Application</h1>
                <EmployeeFilter />
                <hr />
                <EmployeeTable employees={this.state.employees} deleteEmployee={this.deleteEmployee} />
                <hr />
                <EmployeeAdd createEmployee={this.createEmployee} />
            </Container>
        );
    }
}
