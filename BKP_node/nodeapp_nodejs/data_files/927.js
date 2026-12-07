927

Thu Oct 14 2021 20:42:09 GMT+0100 (GMT+01:00)

 frameworks  nodejs  send multipart form data axios with node js

import React from 'react'
import axios, {
    post
} from 'axios';

class SimpleReactFileUpload extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            file: null
        }
        this.onFormSubmit = this.onFormSubmit.bind(this)
        this.onChange = this.onChange.bind(this)
        this.fileUpload = this.fileUpload.bind(this)
    }

    onFormSubmit(e) {
        e.preventDefault() // Stop form submit
        this.fileUpload(this.state.file).then((response) => {
            console.log(response.data);
        })
    }

    onChange(e) {
        this.setState({
            file: e.target.files[0]
        })
    }

    fileUpload(file) {
        const url = 'http://example.com/file-upload';
        const formData = new FormData();
        formData.append('file', file)
        const config = {
            headers: {
                'content-type': 'multipart/form-data'
            }
        }
        return post(url, formData, config)
    }

    render() {
        return ( <
            form onSubmit = {
                this.onFormSubmit
            } >
            <
            h1 > File Upload < /h1> <
            input type = "file"
            onChange = {
                this.onChange
            }
            /> <
            button type = "submit" > Upload < /button> <
            /form>
        )
    }
}



export default SimpleReactFileUpload
const axios = require('axios');
const FormData = require('form-data');

const form = new FormData();
// Second argument  can take Buffer or Stream (lazily read during the request) too.
// Third argument is filename if you want to simulate a file upload. Otherwise omit.
form.append('field', 'a,b,c', 'blah.csv');
axios.post('http://example.org/endpoint', form, {
    headers: form.getHeaders(),
}).then(result => {
    // Handle result…
    console.log(result.data);
});

