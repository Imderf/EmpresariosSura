  var availableTags = 0
  $(function() {
      ciudad = $('#ciudad').val();
      availableTags = [
          // "Armenia",
          // "Barranquilla",
          // "Bogotá",
          // "Bucaramanga",
          // "Cali",
          // "Cartagena de Indias",
          // "Ibagué",
          // "Leticia",
          // "Manizales",
          // "Medellin y área metropolitana",
          // "Neiva",
          // "Pereira",
          // "Popayán",
          // "Santa Marta",
          // "Sincelejo",
          // "Tunja",
          // "Valledupar",
          // "Villavicencio",
          // "Apartadó",
          // "Rionegro",
          // "Cucuta",
          // "Cartago",
          // "El espinal",
          // "Buga",
          // "Nariño",
          // "Palmira"
          "Apartadó",
          "Armenia",
          "Barranquilla",
          "Bogotá",
          "Bucaramanga",
          "Buga",
          "Cali",
          "Cartagena",
          "Cartago",
          "Cúcuta",
          "El espinal",
          "Ibagué",
          "Leticia",
          "Manizales",
          "Medellín y área metropolitana",
          "Montería",
          "Neiva",
          "Palmira",
          "Pasto",
          "Pereira",
          "Popayán",
          "Rionegro",
          "Santa Marta",
          "Sincelejo",
          "Tunja",
          "Valledupar",
          "Villavicencio",
          "Otras"


      ];
      $("#ciudad").autocomplete({
          source: availableTags,
          change: function (event, ui) {
            if (!ui.item) {
                this.value = '';
                alert('Por favor escoja un valor de la lista.');
                video.currentTime = 119;
            }
        }

      });
  });
  // function ciudad_validacion(){
  //   for (i = 0; i < availableTags.length; i++) {
  //       if (ciudad != availableTags[i]) {
  //         alert("Por favor selecciona una de las ciudades de la lista");
  //       }
  //
  //   }
  //
  // }
