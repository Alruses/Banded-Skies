import OBR from "@owlbear-rodeo/sdk";

export function setupCounter(element) {
  let counter = 0;
  const setCounter = (count) => {
    counter = count;
    if(OBR.isAvailable){
      // The current site is embedded in Owlbear Rodeo
     OBR.notification.show("Is this thing on?");
     
     
    }
    
    element.innerHTML = `count is ${counter}`;
    OBR.notification.show(`count is ${counter}`);
    

    
  };
  element.addEventListener("click", () => setCounter(counter + 1));
  setCounter(0);
}