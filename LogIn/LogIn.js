let fakeAPI = "http://localhost:3000/course";

let sendGetAPI = (callbackFn) => {
    fetch(fakeAPI)
        .then((response) => {
            return response.json();
        })
        .then(callbackFn)
}

let successSignUp = (users) => {
    users = users.map((user) => {
        return {
            fullname: user.fullname,
            password: user.password
        }
    })

    let userSuccess = users.find((_user) => {
        return (_user.fullname === user.fullname && _user.password === user.password)
    });
    if (userSuccess === undefined) alert("Tên đăng nhập hoặc mật khẩu sai!")
        else alert("Đăng nhập thành công!");
    
}

let user = {
    fullname,
    password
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
            let value = selectorElement.value;
            
            if (task.isEnter === false){
                checkEnter = false;
                invalidMessage(selectorElement, task);
            }
            else user[`${task.selector}`] = value;   
            
        })

        if (checkEnter) sendGetAPI(successSignUp);
        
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

let isPassword = (selector) => {
    return {
        selector,
        isEnter: false,
        test: function(value) {
            return (value.trim()) ? undefined : "Vui lòng nhập mật khẩu!"
        }
    }
}

let isUserName = (selector) => {
    return {
        selector,
        isEnter: false,
        test: function(value) {
            return (value.trim()) ? undefined : "Tên đăng nhập không hợp lệ!";
        }
    }
}




