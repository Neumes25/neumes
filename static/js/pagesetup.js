import {state} from './state.js'

export function addTextBox(label='&nbsp;', font=0){

    const colour = document.querySelector('input[name="textBoxColour"]:checked')?.value;
    const textBoxFontSize = document.getElementById('textBoxFontSize').value
    let textBoxFont

    if(font==0){
        textBoxFont = document.getElementById('textBoxFont').value
    }
    else{
        textBoxFont=font
    }
    
    
    

    const textBox=document.createElement('div')
    textBox.classList.add('textBox', 'selected');
    textBox.innerHTML=label
    textBox.setAttribute('onclick', "event.stopPropagation(); ")
    
    textBox.addEventListener('click', function (event) {

        if (!textBox.classList.contains('selected')){ 
            textBox.classList.add('selected')
        }
});

    textBox.addEventListener('dblclick', function (event) {
 
        this.setAttribute('contentEditable', 'true')          
});

    textBox.addEventListener('keydown', function (event) {
 
        if(event.key == 'Escape'){
            if (this.getAttribute('contentEditable')=='true'){
                this.setAttribute('contentEditable', 'false')

            }
            else if (this.classList.contains('selected')){
                this.classList.remove('selected')
            }

        }          
});




    if (textBoxFont=="MKD"){
        textBox.style.fontFamily = 'Calibri';
    }      
    else if (textBoxFont=="CSL"){
        textBox.style.fontFamily = 'Irmologion';
        console.log("TUKA")
    }    
    
    textBox.style.fontSize = textBoxFontSize + 'pt' 

    if (colour=='red'){
        textBox.style.color='#ed0000'
    }
    else if (colour=="black"){
        textBox.style.color='#000000'
    }



    if (document.getElementById('twoColumns').checked){
        textBox.style.setProperty('column-count', '2')
    }


    paperContent.appendChild(textBox)
}

export function newLineAtStart(){

    const line=document.createElement('div')
    line.classList.add('newlineAtStart');
   
    paperContent.insertBefore(line, paperContent.firstChild)
}

export function deleteNewLineAtStart(){
    const linesOnTop = document.getElementsByClassName('newlineAtStart');
    if (linesOnTop.length!=0){
        linesOnTop[linesOnTop.length-1].remove()
    }
}

export function addTitleMartira(startingMartiria, position){

    if (document.getElementById("startMartiria") == null ){
        const titleMartiriaPlaceholder = document.createElement('div')
        titleMartiriaPlaceholder.setAttribute("id", "startMartiria")
        titleMartiriaPlaceholder.innerHTML=`<div id="startNote"></div><div id="startTempo"></div>`;
    paperContent.insertBefore(titleMartiriaPlaceholder, paperContent.firstChild)
    }
      
    const possition = document.getElementById(position)
    possition.innerHTML = startingMartiria;
}


export function activetePageNumbers(){
    const numberInput = document.getElementById('pageNumberInput')
    
    window.getComputedStyle(numberInput).getPropertyValue('visibility') == 'hidden' ? numberInput.style.setProperty('visibility', 'visible') :  numberInput.style.setProperty('visibility', 'hidden')
    
}

export function updatePageNumber(value){
        document.getElementById('pageNumber').innerText = value;
}


export function justify(){
    
    window.getComputedStyle(paperContent).justifyContent == 'flex-start' ? paperContent.style.justifyContent = 'space-between' : paperContent.style.justifyContent = 'flex-start';   
}

export function turnOffFooter(){
    state.footerOn = false;
}