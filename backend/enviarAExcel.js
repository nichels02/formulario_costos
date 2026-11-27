import { GoogleSpreadsheet } from "google-spreadsheet";
import creds from "./credenciales.json" with { type: "json" };

const SHEET_ID = "TU_ID_DEL_SHEET";

async function subirDatos(datos) {

    const doc = new GoogleSpreadsheet(SHEET_ID);

    await doc.useServiceAccountAuth(creds);
    await doc.loadInfo();

    const sheet = doc.sheetsByIndex[0];

    const esContenido = datos.QueAreaSeraNecesaria === "Contenido";
    const esDiseno = datos.QueAreaSeraNecesaria === "Diseño";
    const esGestion = datos.QueAreaSeraNecesaria === "Gestión";

    await sheet.addRow({
        "Nombre de proyecto": datos.nombreDeProyecto,

        // region trabajadores
        "Seran requeridos directores": datos.SeranRequeridosDirectores,
        "Cuantos directores seran requeridos": datos.CuantosDirectoresSeranRequeridos,

        "Seran requeridos jefes": datos.SeranRequeridosJefes,
        "Cuantos jefes seran requeridos": datos.CuantosJefesSeranRequeridos,

        "Seran requeridos analistas": datos.SeranRequeridosAnalistas,
        "Cuantos analistas seran requeridos": datos.CuantosAnalistasSeranRequeridos,

        "Seran requeridos practicantes": datos.SeranRequeridosPracticantes,
        "Cuantos practicantes seran requeridos": datos.CuantosPracticantesSeranRequeridos,
        // endregion

        "Horas de trabajo necesarias": datos.HorasDeTrabajoNecesarias,
        "Que area sera necesaria": datos.QueAreaSeraNecesaria,


        // region Contenido
        // region video servicios
        "Video con animacion 3D": esContenido? datos.Contenido.ServiciosDeVideosRequeridos.VideoConAnimacion3D:"-",
        "Cantidad minutos animacion3D":esContenido? datos.Contenido.ServiciosDeVideosRequeridos.CantidadMinutosAnimacion3D:"-",
        "Video con animacion 2D":esContenido? datos.Contenido.ServiciosDeVideosRequeridos.VideoConAnimacion2D:"-",
        "Cantidad minutos animacion 2D":esContenido? datos.Contenido.ServiciosDeVideosRequeridos.CantidadMinutosAnimacion2D:"-",
        "Video institucional":esContenido? datos.Contenido.ServiciosDeVideosRequeridos.VideoInstitucional:"-",
        "Video documental":esContenido? datos.Contenido.ServiciosDeVideosRequeridos.VideoDocumental:"-",
        "Videos para redes sociales por unidad vendido en paquete":esContenido? datos.Contenido.ServiciosDeVideosRequeridos.VideosParaRedesSocialesPorUnidadVendidoEnPaquete:"-",
        "Cantidad de videos para redes sociales":esContenido? datos.Contenido.ServiciosDeVideosRequeridos.CantidadDeVideosParaRedesSociales:"-",
        "Video Dron":esContenido? datos.Contenido.ServiciosDeVideosRequeridos.VideoDron:"-",
        // endregion
        // region video variables
        "Video dron variable":esContenido? datos.Contenido.VariablesDeVideosRequeridos.VideoDron:"-",
        "Musicalizacion":esContenido? datos.Contenido.VariablesDeVideosRequeridos.Musicalizacion:"-",
        "Cantidad minutos musicalizacion":esContenido? datos.Contenido.VariablesDeVideosRequeridos.CantidadMusicalizacion:"-",
        "Tiene subtitulado":esContenido? datos.Contenido.VariablesDeVideosRequeridos.TieneSubtitulado:"-",
        "Subtitulado mas de 1 minuto":esContenido? datos.Contenido.VariablesDeVideosRequeridos.SubtituladoMasDe1Minuto:"-",
        "Subtitulado traduccion inhouse":esContenido? datos.Contenido.VariablesDeVideosRequeridos.SubtituladoTraduccionInhouse:"-",
        "Subtitulado traduccion profesional":esContenido? datos.Contenido.VariablesDeVideosRequeridos.SubtituladoTraduccion:"-",
        "Tiene locucion":esContenido? datos.Contenido.VariablesDeVideosRequeridos.TieneLocucion:"-",
        "Locucion inhouse":esContenido? datos.Contenido.VariablesDeVideosRequeridos.LocucionInhouse:"-",
        "Locucion perio":esContenido? datos.Contenido.VariablesDeVideosRequeridos.LocucionPerio:"-",
        "Locucion michael cielo":esContenido? datos.Contenido.VariablesDeVideosRequeridos.LocucionMichaelCielo:"-",
        "Registro":esContenido? datos.Contenido.VariablesDeVideosRequeridos.Registro:"-",
        // endregion
        // region Fotos servicios
        "Fotos con dron":esContenido? datos.Contenido.ServiciosDeFotosRequeridos.FotosConDron:"-",
        "Timelapse":esContenido? datos.Contenido.ServiciosDeFotosRequeridos.TimelapsePrecioPorMes:"-",
        "Cantidad de meses timelapse":esContenido? datos.Contenido.ServiciosDeFotosRequeridos.CantidadDeMesesTimelapse:"-",
        "Timelapse software para ver online":esContenido? datos.Contenido.ServiciosDeFotosRequeridos.TimelapseSoftwareParaVerOnline:"-",
        "Timelapse entregable final":esContenido? datos.Contenido.ServiciosDeFotosRequeridos.TimelapseEntregableFinal:"-",
        "Sesion de fotos 1 dia":esContenido? datos.Contenido.ServiciosDeFotosRequeridos.SesionDeFotos1dia:"-",
        "Sesion de fotos 1 dia fullday":esContenido? datos.Contenido.ServiciosDeFotosRequeridos.SesionDeFotos1diaFullDay:"-",
        "Sesion de fotos estudio":esContenido? datos.Contenido.ServiciosDeFotosRequeridos.SesionDeFotosEstudio:"-",
        "Sesion de fotos estudio fullday":esContenido? datos.Contenido.ServiciosDeFotosRequeridos.SesionDeFotosEstudioFullDay:"-",
        // endregion
        // region Fotos variables
        "Sesion de fotos 1 dia exterior":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotos1DiaExterior:"-",
        "Sesion de fotos 1 dia retrato":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotos1DiaRetrato:"-",
        "Sesion de fotos 1 dia Posada":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotos1DiaPosada:"-",
        "Sesion de fotos 1 dia evento":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotos1DiaEvento:"-",
        "Sesion de fotos 1 dia operacion":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotos1DiaOperacion:"-",
        "Sesion de fotos 1 dia edicion":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotos1DiaEdicion:"-",
        "Sesion de fotos 1 dia retoques":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotos1DiaRetoques:"-",
        "Sesion de fotos estudio backing_fondo":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotosEstudioBacking_fondo:"-",
        "Sesion de fotos estudio retrato":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotosEstudioRetrato:"-",
        "Sesion de fotos estudio posada":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotosEstudioPosada:"-",
        "Sesion de fotos estudio operaciones":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotosEstudioOperaciones:"-",
        "Sesion de fotos estudio edicion":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotosEstudioEdicion:"-",
        "Sesion de fotos estudio retoque":esContenido? datos.Contenido.VariablesDeFotosRequeridos.SesionDeFotosEstudioRetoque:"-",
        // endregion
        // endregion

        // region diseño
        "Beanding":esDiseno? datos.ServiciosRequeridosDiseno.Beanding:"-",
        "Beanding taller de marca":esDiseno? datos.ServiciosRequeridosDiseno.BeandingTallerDeMarca:"-",
        "Beanding propuestas de ruta visual":esDiseno? datos.ServiciosRequeridosDiseno.Beanding3PropuestasDeRutaVisual:"-",
        "Beanding logotipo":esDiseno? datos.ServiciosRequeridosDiseno.BeandingLogotipo:"-",
        "Beanding brandbook":esDiseno? datos.ServiciosRequeridosDiseno.BeandingBrandbook:"-",
        "Beanding toolkit":esDiseno? datos.ServiciosRequeridosDiseno.BeandingToolkit:"-",
        "Infografia":esDiseno? datos.ServiciosRequeridosDiseno.Infografia:"-",
        "Catalogo":esDiseno? datos.ServiciosRequeridosDiseno.Catalogo:"-",
        "Catalogo cantidad de paginas":esDiseno? datos.ServiciosRequeridosDiseno.CatalogoCantidadDePaginas:"-",
        "Guia":esDiseno? datos.ServiciosRequeridosDiseno.Guia:"-",
        "Manual":esDiseno? datos.ServiciosRequeridosDiseno.Manual:"-",
        "Plantilla PPT":esDiseno? datos.ServiciosRequeridosDiseno.PlantillaPPT:"-",
        "Presentacion PPT":esDiseno? datos.ServiciosRequeridosDiseno.PresentacionPPT:"-",
        "Flyer":esDiseno? datos.ServiciosRequeridosDiseno.Flyer:"-",
        "Folleto":esDiseno? datos.ServiciosRequeridosDiseno.Folleto:"-",
        "Poster":esDiseno? datos.ServiciosRequeridosDiseno.Poster:"-",
        "Merchandising":esDiseno? datos.ServiciosRequeridosDiseno.Merchandising:"-",
        "Reporte":esDiseno? datos.ServiciosRequeridosDiseno.Reporte:"-",
        "Reporte cantidad de paginas":esDiseno? datos.ServiciosRequeridosDiseno.ReporteCantidadDePaginas:"-",
        // endregion

        // region gestion
        "Asesoria":esGestion? datos.ServiciosRequeridosGestion.Asesoria:"-",
        "Manejo de redes":esGestion? datos.ServiciosRequeridosGestion.ManejoDeRedes:"-",
        "Cantidad de meses manejo de redes":esGestion? datos.ServiciosRequeridosGestion.CantidadDeMesesManejoDeRedes:"-",
        "Mapeo de stakeholders":esGestion? datos.ServiciosRequeridosGestion.MapeoDeStakeholders:"-",
        "Estudios cualitativos y cuantitativos":esGestion? datos.ServiciosRequeridosGestion.EstudiosCualitativosYCuantitativos:"-",
        "Estrategia de comunicacion":esGestion? datos.ServiciosRequeridosGestion.EstrategiaDeComunicacion:"-",
        "Campanas creativas":esGestion? datos.ServiciosRequeridosGestion.CampanasCreativas:"-",
        "Gestion de crisis":esGestion? datos.ServiciosRequeridosGestion.GestionDeCrisis:"-",
        "Relacion de prensa y gestion de medios":esGestion? datos.ServiciosRequeridosGestion.RelacionDePrensaYGestionDeMedios:"-",
        "Media training":esGestion? datos.ServiciosRequeridosGestion.MediaTraining:"-",
        "Talleres":esGestion? datos.ServiciosRequeridosGestion.Talleres:"-",
        "Gestion y produccion de eventos":esGestion? datos.ServiciosRequeridosGestion.GestionYProduccionDeEventos:"-",
        "Activaciones":esGestion? datos.ServiciosRequeridosGestion.Activaciones:"-",
        // endregion

        // region Transporte
        "Requiere transporte": datos.RequiereTransporte,
        "Cuanto costo el transporte": datos.CuantoCostoElTransporte,
        // endregion

        // region Alimento
        "Requiere alimentacion": datos.RequiereAlimentacion,
        "Alimento para cuantos dias": datos.AlimentoParaCuantosDias,
        "Costo de alimento por persona de un dia": datos.CostoDeAlimentoPorPersonaDeUnDia,
        // endregion

        "Recargo fuera del horario": datos.RecargoFueraDelHorario,
        "Horas fuera del horario": datos.HorasFueraDelHorario,

        "Lista de sevicios sin precio": datos.ListaDeSeviciosSinPrecio.join(", "),
        "Lista de servicios cotizados": datos.ListaDeServiciosCotizados.join(", "),
        "Lista de trabajadores cotizados": datos.ListaDeTrabajadoresCotizados.join(", "),


        "Precio base de servicios": datos.PrecioBaseDeServicios,
        "Precio trabajadores": datos.PrecioTrabajadores,
        "Precio extras": datos.PrecioExtras,
        "Precio de servicios sin cotizar": 0,


        "Precio base": datos.PrecioBase,

        "Precio con ganancia": datos.PrecioConGanancia,



    });

    console.log("Dato subido");
}

subirDatos();