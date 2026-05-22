const accountId = 12345
let accountEmail = "kishalay@google.com"
var accountPassword = "8688"
accountCity = "jaipur"
let accountState 

// accountId =34567 this is not allowed 
 accountEmail = "raj@google.com"
 accountPassword = "palalala"
 accountCity = "bangluru"

 /*  prefer not to use var
     due to issue in functional and block scope 
*/

console.table([accountId,accountEmail,accountPassword,accountCity,accountState])