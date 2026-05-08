    let today = new Date().toISOString().split("T")[0];

    document.getElementById("startDate").setAttribute("min", today);
    document.getElementById("endDate").setAttribute("min", today);

    let destination = document.getElementById("destination");
    let totalCost = document.getElementById("totalCost");

    destination.addEventListener("change", function(){

      let cost = this.value;

      totalCost.innerText = cost || 0;

    });

    let form = document.getElementById("travelForm");

    form.addEventListener("submit", function(e){

      e.preventDefault();

      Swal.fire({
        icon: 'success',
        title: 'Booking Successful!',
        text: 'Your travel booking has been confirmed.',
        confirmButtonColor: '#0d6efd'
      });

      form.reset();
      totalCost.innerText = 0;

    });

    document.getElementById("cancelBtn")
    .addEventListener("click", function(){

      Swal.fire({
        icon: 'warning',
        title: 'Travel Cancelled',
        text: 'Your booking has been cancelled.',
        confirmButtonColor: '#dc3545'
      });

      form.reset();
      totalCost.innerText = 0;

    });