//using switch  case
function runtests(testType) {
    switch (testType) {
        case "Smoke":
            console.log("Smoke Testcases are running");
            break;
        case "Sanity":
            console.log("Sanity Testcases are running");
            break;
        case "Regression":
            console.log("Regression Testcases are running");
            break;
        case "System":
            console.log("System Testcases are running");
            break;
        case "ETL":
            console.log("ETL Testcases are running");

    }

}
runtests("ETL");
//O/P ETL Testcases are running