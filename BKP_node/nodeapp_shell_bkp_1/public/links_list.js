$(document).ready(function(){
$.ajax({
    type: 'POST',
    data: {'search_term': 'node django',
           'search_keyword': 'node replace',
           'limit_sql': 10,
          },
        datatype: 'json',
                url: 'http://localhost:3000/links/search_link_ajax',            
                success: function(data) {
                    /*
                    console.log('success data from links/search_link_ajax');
                    console.log(data);*/
                    /*console.log(JSON.stringify(data));*/
                }
            });/*end ajax*/

});/*end document ready*/

function do_search()
{


var search_term=$("#search_link_term").val();
var search_keyword=$("#search_link_keyword").val();
var limit_sql=$("#limit_link_sql").val();

$.ajax({
    type: 'POST',
    data: {'search_term': search_term,
           'search_keyword': search_keyword,
           'limit_sql': limit_sql,
          },
        datatype: 'json',
                url: 'http://localhost:3000/links/search_link_ajax',            
                success: function(data) 
                {
                    /*var nb_showed_div =$('#main-div .specific-class').length*/

                    /*otherwise in VanillaJS (from IE8 included) you may use  */

                    var nb_showed_div = document.querySelectorAll('#main_div_bobnamespringsummer .link_div_bobnamespringsummer').length;
                    var str_ids = data[0].selected_link_ids;
                    var arr_ids = str_ids.split(',');

                    var divsToHide = document.getElementsByClassName("link_div_bobnamespringsummer"); //divsToHide is an array
                    for(var i = 0; i < divsToHide.length; i++)
                        {
                            /*divsToHide[i].style.visibility = "hidden"; */
                            divsToHide[i].style.display = "none"; 
                        }
                           
                    if (data[0].selected_link_ids || data[0].selected_link_ids.length !== 0)
                    { 
                        var divsToHide = document.getElementsByClassName("link_div_bobnamespringsummer"); //divsToHide is an array

                        for(var i = 0; i < divsToHide.length; i++)
                        {
                            /*divsToHide[i].style.visibility = "hidden"; */
                            divsToHide[i].style.display = "none"; 
                        }
                        for (var i = 0; i < arr_ids.length; i++) {
                            console.log("link_div_");
                            console.dir('#link_div_'+arr_ids[i]);
                            $('#link_div_'+arr_ids[i]).show();
                        }

                    }

                    console.log('success data from links/search_link_ajax');
                    console.dir(data);
                    /*document.getElementById("result_div").innerHTML=JSON.stringify(data);*/
                    /*var keyword = $('#col'+i+'_filter').val();*/
                    /*console.log(JSON.stringify(data));*/
                }
        });/*end ajax*/

 return false;
}