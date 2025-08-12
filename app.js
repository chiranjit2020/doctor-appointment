function appointmentForm() {
    return {
        currentStep: 1,
        totalSteps: 3,
        form: {
            name: '',
            age: '',
            gender: '',
            date: '',
            time: '',
            department: '',
            email: '',
            phone: '',
            notes: ''
        },
        errors: {},

        nextStep() {
            if (this.validateStep(this.currentStep)) {
                this.currentStep++;
            }
        },

        prevStep() {
            this.currentStep--;
        },

        validateStep(step) {
            this.errors = {};

            if (step === 1) {
                if (!this.form.name) this.errors.name = 'Name is required';
                if (!this.form.age || this.form.age < 0) this.errors.age = 'Enter a valid age';
                if (!this.form.gender) this.errors.gender = 'Select gender';
            }

            if (step === 2) {
                if (!this.form.date) this.errors.date = 'Select a date';
                if (!this.form.time) this.errors.time = 'Select a time';
                if (!this.form.department) this.errors.department = 'Select department';
            }

            if (step === 3) {
                if (!this.form.email.includes('@')) this.errors.email = 'Valid email required';
                if (!this.form.phone || this.form.phone.length < 10) this.errors.phone = 'Valid phone number required';
            }
            
            return Object.keys(this.errors).length === 0;
        },

        submitForm() {
            if (this.validateStep(this.currentStep)) {

                fetch('http://localhost:3000/submit', {
                    method: 'post',
                    headers: { 'Content-Type' : 'application/json' },
                    body: JSON.stringify( this.form )
                })
                .then( res => res.json() )
                .then( data => {
                    alert(data.message)
                    this.form = {
                        name: '',
                        age: '',
                        gender: '',
                        date: '',
                        time: '',
                        department: '',
                        email: '',
                        phone: '',
                        notes: ''
                    }
                    this.currentStep = 1;
                    this.errors = {};
                })
                .catch( err => alert('Failed: ' + err.message ) )


                //console.log("Form submitted:", this.form);
                //alert("Appointment booked successfully!");
            }
        }
    }
}