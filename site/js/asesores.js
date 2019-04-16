

$(function() {
	$('#asesor').autocomplete({
		source: function (request, response) {
			$.getJSON("https://api.suraenlinea.com/sura/consultarAsesores/" + request.term, function (data) {
				response($.map(data.asesores, function (item) {
					return {
						label: item.nombreCodigo,
						value: item.nombreCodigo,
						asesorCodigo:item.codigo
					};
				}));
			});
		},
		change: function (event, ui) {
			if (ui.item === null) {
				$(this).val('');
				$('#codigoAsesor').val('');
				alert('Por favor escoja un valor de la lista.');
				video.currentTime = 92;
			}else{
				$("#codigoAsesor").val(ui.item.asesorCodigo);
				asesorcod = ui.item.asesorCodigo;
				// console.log(ui.item.asesorCodigo);
			}
		},
		minLength: 3,
		delay: 100
	});
});
