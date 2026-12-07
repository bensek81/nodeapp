==============================
 how to send post request js fetch  
==============================
componentDidMount() {     // Simple POST request with a JSON body using fetch     const requestOptions = {         method: 'POST',         headers: { 'Content-Type': 'application/json' },         body: JSON.stringify({ title: 'React POST Request Example' })     };     fetch('https://jsonplaceholder.typicode.com/posts', requestOptions)         .then(response => response.json())         .then(data => this.setState({ postId: data.id })); }
  
==============================
1830 at  Tue Oct 12 2021 13:29:13 GMT+0100 (GMT+01:00)
==============================
