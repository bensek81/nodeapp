==============================
 add classnames to body  
==============================
openModal = (event) => {   document.body.classList.add('modal-open');   this.setState({ showModal: true }); } hideModal = (event) => {   document.body.classList.remove('modal-open');   this.setState({ showModal: false }); }
  
==============================
333 at  Tue Oct 12 2021 13:26:36 GMT+0100 (GMT+01:00)
==============================
