95

Tue Oct 12 2021 10:39:01 GMT+0000 (temps universel coordonné)

 How to Set focus to first text input in a bootstrap modal after shown

$("#dialog-cancelReasonModal").on('shown.bs.modal', function() {
    $(this).find('#txtName').focus();
}); & bull;
ID of the bootstrap POP - UP = dialog - cancelReasonModal & bull;
ID of the TextBox = 'txtName'
$('#myModal').on('shown.bs.modal', function() {
    $('#textareaID').focus();
})
/* My solutioin ..  // focus on button close .. so when you press Enter key .. modal closes .. again comunicating with bs.modal only attainable by jq 			$(ids.id4).on(`shown.bs.modal`, function(){ 				$(`#modal-diag1 button`).focus() 			})   ==============================================================   // check the following for    $("#dialog-cancelReasonModal").on('shown.bs.modal', function () {                 $(this).find('#txtName').focus();             });  &bull;	ID of the bootstrap POP-UP = dialog-cancelReasonModal  &bull;	ID of the TextBox = 'txtName'
<input value="" autofocus>  // not tested yet // https://stackoverflow.com/questions/15247849/how-to-set-focus-to-first-text-input-in-a-bootstrap-modal-after-shown

