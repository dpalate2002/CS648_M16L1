import React from 'react';
import { Form, Button } from 'react-bootstrap';

export default class EmployeeAdd extends React.Component {
    constructor() {
        super();
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleSubmit(e) {
        e.preventDefault();
        const form = document.forms.employeeAdd;
        const employee = {
            name: form.name.value,
            extension: form.extension.value,
            email: form.email.value,
            title: form.title.value,
            dateHired: new Date(),
            currentlyEmployed: true,
        }
        this.props.createEmployee(employee);
        form.name.value = "";
        form.extension.value = "";
        form.email.value = "";
        form.title.value = "";
    }

    render() {
        return (
            <Form name="employeeAdd" onSubmit={this.handleSubmit} className="d-flex gap-2 mb-3">
                <Form.Control type="text" name="name" placeholder="Name" />
                <Form.Control type="text" name="extension" placeholder="Extension" />
                <Form.Control type="text" name="email" placeholder="Email" />
                <Form.Control type="text" name="title" placeholder="Title" />
                <Button type="submit" variant="primary">Add</Button>
            </Form>
        );
    }
}