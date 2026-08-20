let fakeAPI = "http://localhost:3000/course";  

let user = {
    fullname,
    email,
    password
}

let sendPostAPI = (dataUser) => {
    fetch(fakeAPI, {
        method: "POST",
        body: JSON.stringify(dataUser),
        headers: {
            'content-type': 'application/json'
        }
    })
    .then((response) => {
        return response.json();
    })
}

let invalidMessage = (selectorElement, task) => {
    let formGroup = selectorElement.parentElement,
        formMessage = formGroup.querySelector(".form-message");
    
    let error = task.test(selectorElement.value);
        if (error){
            formMessage.innerText = error; 
            task.isEnter = false;  
            formGroup.classList.add("invalid");
        }
        else{   
            formMessage.innerText = "";
            task.isEnter = true;
            formGroup.classList.remove("invalid");
        }
    
    selectorElement.oninput = () => {
        formMessage.innerText = "";
        formGroup.classList.remove("invalid");
    }
}

let handleError = (selectorElement, task) => {
    let formGroup = selectorElement.parentElement,
        formMessage = formGroup.querySelector(".form-message");

    selectorElement.onblur = () => {
        invalidMessage(selectorElement, task);
    }
}

let handleSubmit = (btnSubmit, form, tasks) => {
    btnSubmit.addEventListener("click", (e) => {
        e.preventDefault();
        let checkEnter = true;

        tasks.forEach((task) => {
            let selectorElement = form.querySelector(`#${task.selector}`);

            if (task.isEnter === false){
                checkEnter = false;
                invalidMessage(selectorElement, task);
            }
            else user[`${task.selector}`] = selectorElement.value;   
        })

        if (checkEnter) sendPostAPI(user);
    })
}


validate = (option) => {
    let form = document.querySelector(`#${option.form}`);
    
    //Handle logic enter form
    option.tasks.forEach((task) => {
        let selectorElement = form.querySelector(`#${task.selector}`);
        handleError(selectorElement, task);
    }) 
    
    //Handle logic submit form
    let btnSubmit = form.querySelector(`#${option.submitID}`);
    handleSubmit(btnSubmit, form, option.tasks);
}


validate.isFullName = (selector) => {
    return {
        selector,
        isEnter: false,
        test: function(value) {
            return (value.trim()) ? undefined : "Vui lòng nhập tên!"
        }
    }
}

validate.isEmail = (selector) => {
    return {
        selector,
        isEnter: false,
        test: function(value) {
            let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return pattern.test(value) ? undefined : "Email không hợp lệ!"
        }
    }
}

validate.isPassword = (selector) => {
    return {
        selector,
        isEnter: false,
        test: function(value) {
            return (value.trim()) ? undefined : "Vui lòng nhập mật khẩu!"
        }
    }
}

validate.isRePassword = (selector) => {
    
    return {
        selector,
        isEnter: false,
        test: function(value) {
            return (user.password === value.trim()) ? undefined : "Mật khẩu không chính xác!";
        }
    }
}

alert("Chỉnh sửa lần 1");

