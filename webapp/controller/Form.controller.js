sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("forms.controller.Form", {
        onInit: function () {
            var oFormData = {
                form: {
                    name: "",
                    age: "",
                    department: "",
                    dateofjoining: ""
                },
                employees: []
            };

            var oModel = new sap.ui.model.json.JSONModel(oFormData);
            this.getView().setModel(oModel);
        },
        onsave: function () {
            debugger
            var oModel = this.getView().getModel();
            var oForm = oModel.getProperty("/form");

            if (!oForm.name || !oForm.age || !oForm.department || !oForm.dateofjoining) {
                sap.m.MessageToast.show("Please Fill the Fields");
                return;
            }
            var aEmployees = oModel.getProperty("/employees");
            aEmployees.push({ ...oForm });
            oModel.setProperty("/employees", aEmployees);

            oModel.setProperty("/form", {
                name: "",
                age: "",
                department: "",
                dateofjoining: ""
            });

            sap.m.MessageToast.show("Employee saved!");

        }

    });
});