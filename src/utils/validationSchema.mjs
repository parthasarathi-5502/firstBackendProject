export const createUserValidationSchema = {
    name : {
        notEmpty: {
            errorMessage : "User name cannot be empty",
        },
        isLength: {
            Option: {min:3 , max:15},
            errorMessage : "Lenth must be greater the 3 and less than 15"
        }
    },
    age : {
        notEmpty :{
            errorMessage : "User age cannot be empty"
        }
        
    },
    score: {
        notEmpty: {
            errorMessage : "Score cannot be empty"
        }
    }
};
export const createProductValidationSchema = {
    pro_name: {
        notEmpty : {
            errorMessage : "Product name cannot be empty",
        },
         isLength : {
        Option : {
            min : 3 ,
            max : 15
        },
        errorMessage : "Product Length should be between 3 to 15"
    }
    }
   
}