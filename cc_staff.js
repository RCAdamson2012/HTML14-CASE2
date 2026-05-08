"use strict";

/*
   New Perspectives on HTML5, CSS3, and JavaScript 6th Edition
   Tutorial 14
   Case Problem 2

   Author: Craig Adamson
   Date:   5/8/2026
   
   Filename: cc_staff.js
   
      
*/


/* Constructor function for the employee class */
function employee(id, firstName, lastName, dept, position, email, phone, photo) {
   this.id = id;
   this.firstName = firstName;
   this.lastName = lastName;
   this.dept = dept;
   this.position = position;
   this.email = email;
   this.phone = phone;
   this.photo = photo;
}


/* Object literal for search results */
var searchResult = {
   employees: [],

   sortById: function() {
      this.employees.sort(function(a, b) {
         if (a.id < b.id) {
            return -1;
         } else {
            return 1;
         }
      });
   }
};


/* Event listener to retrieve and display employee records matching the search condition */
document.getElementById("searchButton").addEventListener("click", function() {

   var tableBody = document.querySelector("table#staffTable tbody");
   var tableCaption = document.querySelector("table#staffTable caption");

   // Remove all previous table rows
   tableBody.removeChildren();

   // Clear previous search results
   searchResult.employees = [];

   // Loop through employee records
   staff.directory.forEach(function(record) {

      /* --- Search by Last Name --- */

      var nameSearch = document.getElementById("nameSearch").value;
      var nameSearchType = document.getElementById("nameSearchType").selectedValue();
      var nameRegExp;

      switch (nameSearchType) {
         case "contains":
            nameRegExp = new RegExp(nameSearch, "i");
            break;

         case "beginsWith":
            nameRegExp = new RegExp("^" + nameSearch, "i");
            break;

         case "exact":
            nameRegExp = new RegExp("^" + nameSearch + "$", "i");
            break;
      }

      var foundName = nameRegExp.test(record.lastName);


      /* --- Search by Position --- */

      var positionSearch = document.getElementById("positionSearch").value;
      var positionSearchType = document.getElementById("positionSearchType").selectedValue();
      var positionRegExp;

      switch (positionSearchType) {
         case "contains":
            positionRegExp = new RegExp(positionSearch, "i");
            break;

         case "beginsWith":
            positionRegExp = new RegExp("^" + positionSearch, "i");
            break;

         case "exact":
            positionRegExp = new RegExp("^" + positionSearch + "$", "i");
            break;
      }

      var foundPosition = positionRegExp.test(record.position);


      /* --- Search by Department --- */

      var deptSearch = document.getElementById("deptSearch").selectedValue();

      if (deptSearch === "" || deptSearch === record.dept) {
         var foundDept = true;
      } else {
         var foundDept = false;
      }


      /* --- Add Matching Employee Records --- */

      if (foundName && foundPosition && foundDept) {

         searchResult.employees.push(
            new employee(
               record.id,
               record.firstName,
               record.lastName,
               record.dept,
               record.position,
               record.email,
               record.phone,
               record.photo
            )
         );

      }

   });


   /* --- Display Total Records Found --- */

   tableCaption.textContent =
      searchResult.employees.length + " records found";


   /* --- Sort Results by Employee ID --- */

   searchResult.sortById();


   /* --- Display Search Results in Table --- */

   searchResult.employees.forEach(function(record) {

      var tableRow = document.createElement("tr");

      tableRow.innerHTML =
         "<td><img src='" + record.photo + "' /></td>" +
         "<td>" + record.firstName + " " + record.lastName + "</td>" +
         "<td>" + record.dept + "</td>" +
         "<td>" + record.position + "</td>" +
         "<td><a href='mailto:" + record.email + "'>" +
         record.email + "</a></td>" +
         "<td><a href='tel:" + record.phone + "'>" +
         record.phone + "</a></td>";

      tableBody.appendChild(tableRow);

   });

});



/* --- Methods added to native objects --- */


/* Method added to any DOM element that removes all child nodes of element */
HTMLElement.prototype.removeChildren = function() {

   while (this.firstChild) {
      this.removeChild(this.firstChild);
   }

};


/* Method added to the select element to return the value of the selected option */
HTMLSelectElement.prototype.selectedValue = function() {

   var sIndex = this.selectedIndex;
   return this.options[sIndex].value;

};