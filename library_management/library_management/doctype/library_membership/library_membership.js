// Copyright (c) 2025, Vaishali Sahni and contributors
// For license information, please see license.txt

// frappe.ui.form.on("Library Membership", {
// 	refresh(frm) {

// 	},
// });

frappe.ui.form.on("Library Membership", {
    from_date: function (frm) {
        if (frm.doc.from_date && !frm.doc.to_date) {
            frappe.db.get_single_value("Library Settings", "loan_period").then(value => {
                let loan_period = value || 30;
                frm.set_value("to_date", frappe.datetime.add_days(frm.doc.from_date, loan_period));
            });
        }
    }
});
