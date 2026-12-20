function addMovie(){
            var movieTitle = document.getElementById("movieTitle").value; 
            var movieYear = document.getElementById("movieYear").value; 
            var movieActor = document.getElementById("movieActor").value; 
            if (movieTitle == "")
            {
                alert("WPISZ TYTÓŁ");
                return;
            }   
            if (movieActor == "")
            {
                alert("WPISZ AKTORA");
                return;
            } 
            if (movieYear == "")
            {
                alert("WPISZ ROK");
                return;
            } 
            var li = document.createElement("li");
            li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActor;
            var movieList = document.getElementById("movieList");
            movieList.appendChild(li);
            document.getElementById("movieTitle").value = ""; 
            document.getElementById("movieYear").value = ""; 
            document.getElementById("movieActor").value = ""; 
        }
        function deliteMovie() {
            var checkedBoxes = document.querySelectorAll("input[type='checkbox']:checked");

            for (var i = 0; i < checkedBoxes.length; i++) {
                document.getElementById("movieList").removeChild(checkedBoxes[i].parentNode);
            }
        }