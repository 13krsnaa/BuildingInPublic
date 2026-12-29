//  () => void  means that this function return nothing , telling its type
function runAfter1Sec(fn: () => void) {
  setTimeout(fn, 1000);
}
runAfter1Sec(function () {
  console.log("hello ");
});
