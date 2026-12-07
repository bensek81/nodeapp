==============================
 react-native array.filter by index arrow function  
==============================
_onHandleRemoveSubmittedPicture = async (i, pictureindex) => { 	console.log('_onHandleRemoveSubmittedPicture: Entering Function'); 	console.log('_onHandleRemoveSubmittedPicture: index passed in is: ', pictureindex); // // in react-native, removing an item from an array. SelectedStoryPhotos is the array name, remember item is the array item, index is it's position in the arry, picture // index is the index of the array item you want removed passed in. //  	this.setState(state => { 		const selectedStoryPhotos = state.selectedStoryPhotos.filter((item, index) => pictureindex !== index); 		return {selectedStoryPhotos, 		}; 	}); 	console.log('_onHandleRemoveSubmittedPicture: selectedStoryPhotos after removal of index',pictureindex,'array = ',this.state.selectedStoryPhotos); }
// // in react-native, removing an item from an array. SelectedStoryPhotos is the array name, remember item is the array item, index is it's position in the arry, picture // index is the index of the array item you want removed passed in. //  	this.setState(state => { 		const selectedStoryPhotos = state.selectedStoryPhotos.filter((item, index) => pictureindex !== index); 		return {selectedStoryPhotos, 		}; 	});
const handleChange = (e) => {       const id = hospitalsDetails.filter(obj => obj.hospitalName == e.target.value)       setCurrentApp({ ...currentApp, [e.target.id]: e.target.value, ["hospitalID"]: id.hospitalID })   }
  
==============================
3946 at  Tue Oct 12 2021 13:32:51 GMT+0100 (GMT+01:00)
==============================
