sap.ui.define([
    "sap/ui/core/mvc/Controller",
 "sap/m/MessageToast",
  "sap/m/MessageBox"

], (Controller, MessageToast, MessageBox) => {
    "use strict";

    return Controller.extend("com.trial.formui5app.controller.SimpleFormView", {
        onInit() {
        },
        onRadioButtonSelected(oEvent) {
            var oFormModel = this.getOwnerComponent().getModel("SimpleFormDataModel");
            var selectedMartialStatus = oEvent.getSource().getProperty("text");
            oFormModel.setProperty("/maritialStatus", selectedMartialStatus);
            this.getOwnerComponent().getModel("SimpleFormDataModel").refresh(true);

        },
        onCheckBoxSelected(oEvent) {
         
 const oCB = oEvent.getSource();
  const bSelected = oEvent.getParameter("selected");
  const sText = oCB.getProperty("text"); // e.g., "Java", "SAPUI5", "ABAP"

  const oModel = this.getView().getModel("SimpleFormDataModel");

  // Read current array (ensure it's an array)
  const aCurrent = oModel.getProperty("/coursesInterested") || [];

  let aNext;
  if (bSelected) {
    // Add only if not already present
    aNext = aCurrent.includes(sText) ? aCurrent : aCurrent.concat(sText);
  } else {
    // Remove if present
    aNext = aCurrent.filter(v => v !== sText);
  }

  // Update ONLY this property; nothing else is overwritten
  oModel.setProperty("/coursesInterested", aNext);

        },
        onPhoneNumber(oEvent) {
            let sValue = oEvent.getParameter("value");
            // Remove non-digits
            sValue = sValue.replace(/\D/g, "");
            // Restrict to 10 digits
            if (sValue.length > 10) {
                sValue = sValue.substring(0, 10);
            }
            oEvent.getSource().setValue(sValue);
        },
        async onSavePressed (oEvent){
            var oModel = this.getOwnerComponent().getModel();
        var oFormModelData = this.getOwnerComponent().getModel("SimpleFormDataModel").getData();
         const sUpdateGroupId = "EmployeeGroup";
         var that = this;
        if(!oFormModelData.firstName || !oFormModelData.lastName || !oFormModelData.age 
        || !oFormModelData.email ||   !oFormModelData.email || !oFormModelData.phoneNumber
        ||  !oFormModelData.designation || !oFormModelData.maritialStatus || !oFormModelData.coursesInterested
        ){
             
         MessageBox.error("Please enter all the form details!");
        return;
  
        } else{
            try {
                const oListBinding = oModel.bindList("/EmployeeForm",undefined, undefined, undefined, {
          $$updateGroupId: sUpdateGroupId
});
         var oContext= oListBinding.create({
          firstName: oFormModelData.firstName,
          lastName : oFormModelData.lastName,
          age    : oFormModelData.age,
          email : oFormModelData.email,
          phoneNumber    : oFormModelData.phoneNumber,
          designation : oFormModelData.designation,
          martialStatus : oFormModelData.maritialStatus,
          interestedCourses: oFormModelData.coursesInterested 
        });
  await oModel.submitBatch(sUpdateGroupId);
  
 const createdData = oContext.getObject(); // after successful POST
        MessageToast.show("Form has been saved successfully.");
        that.onCancelPressed();

}catch(err){

const sMessage = err && err.message ? err.message : "Save failed.";
        MessageBox.error(sMessage);

            } 
        }

        },
        onCancelPressed(){
            var oFormModel = this.getOwnerComponent().getModel("SimpleFormDataModel");
            oFormModel.setProperty("/firstName","");
            oFormModel.setProperty("/lastName","");
            oFormModel.setProperty("/age","");
            oFormModel.setProperty("/email","");
            oFormModel.setProperty("/phoneNumber","");
            oFormModel.setProperty("/designation","");
            oFormModel.setProperty("/maritialStatus","");
            oFormModel.setProperty("/coursesInterested",[]);
            oFormModel.refresh(true);

        }
    });
});