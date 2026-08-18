// ======================================================
// Supermarket Billing System
// Web Technology Assignment - Question 5
// ======================================================


// ------------------------------------------------------
// User-defined function
// Calculates the amount for one product
// ------------------------------------------------------

function productAmount(quantity, unitPrice) {

    // Multiplication operator

    return quantity * unitPrice;

}


// ------------------------------------------------------
// Main billing function
// ------------------------------------------------------

function generateBill() {


    // Variable

    let total = 0;


    // Array containing product input IDs

    const products = [

        ["q1", "p1"],

        ["q2", "p2"],

        ["q3", "p3"],

        ["q4", "p4"]

    ];


    // --------------------------------------------------
    // Iteration
    // Calculate amount for every product
    // --------------------------------------------------

    for (
        const [quantityId, priceId]
        of products
    ) {


        // Read quantity

        const quantity =
            Number(
                document
                    .getElementById(quantityId)
                    .value
            );


        // Read unit price

        const unitPrice =
            Number(
                document
                    .getElementById(priceId)
                    .value
            );


        // --------------------------------------------------
        // Validation
        // --------------------------------------------------

        if (

            quantity < 0 ||

            unitPrice < 0 ||

            Number.isNaN(quantity) ||

            Number.isNaN(unitPrice)

        ) {

            document.getElementById("message")
                .textContent =
                "Please enter valid positive values.";

            return;

        }


        // Add product amount to total

        total +=
            productAmount(
                quantity,
                unitPrice
            );

    }


    // --------------------------------------------------
    // Discount
    // 10% discount if total exceeds ₹2000
    // --------------------------------------------------

    let discount = 0;


    if (total > 2000) {

        discount =
            total * 0.10;

    }


    // --------------------------------------------------
    // Final payable amount
    // --------------------------------------------------

    const payable =
        total - discount;


    // --------------------------------------------------
    // Display result
    // --------------------------------------------------

    document.getElementById("total")
        .textContent =
        total.toFixed(2);


    document.getElementById("discount")
        .textContent =
        discount.toFixed(2);


    document.getElementById("payable")
        .textContent =
        payable.toFixed(2);


    // Show bill

    document.getElementById("bill")
        .classList
        .remove("hidden");


    // Display message

    document.getElementById("message")
        .textContent =

        discount > 0

            ? "10% discount applied because the total exceeds ₹2000."

            : "No discount applied. Spend more than ₹2000 to receive 10% off.";

}