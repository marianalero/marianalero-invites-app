import { Fade } from "react-awesome-reveal";
import DressCode, {
  DressCodeProps,
} from "../../components/DressCode/DressCode";

import { EventCardProps } from "../../components/EventCard/models/EventCardProps";
import FooterInvites from "../../components/Footer/FooterInvites";
import Grid from "@mui/material/Grid2";
import { Box,  Button,  Container,  Stack, Typography, useMediaQuery } from "@mui/material";
import { useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

import { ENVELOPE_OPEN_MS } from "../../components/EnvelopeIntro/animations";
import RSVPForm from "../../components/RSVP/RSVPForm";
import { getAssets } from "../../services/mediaApiClient";
import type { InvitationAsset } from "../../models/invitationAsset";
import CalendarButton from "../../components/CalendarButton/CalendarButton";
import ImageMiddle from "../../components/ImageMiddle/ImageMiddle";

import MusicFabPlayer, { MusicFabPlayerHandle } from "../../components/MusicFabPlayer/MusicFabPlayer";
import { URL_REPO } from "../../config";
import { Guest } from "../../models/guest";
import { getGuestById } from "../../services/guestApiClient";

import Adornment from "../../components/Adornment/Adornment";
import CountDown from "../../components/CountDown/CountDownImage/CountDown";
import EnvelopeIntro from "../../components/EnvelopeIntro/EnvelopeIntro";


const photoFrame = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    // borderRadius: "15px",
    border: "1px solid rgba(255,255,255,0.65)",
    boxShadow: "0 8px 22px rgba(0,0,0,0.28)",
  };
// =========================
// Background Palette
// =========================

export const BG_MAIN = "#102D70"; // Azul rey principal

export const BG_SECTION = "#173C87"; // Azul zafiro

export const BG_ALT = "#0B2054"; // Azul noche profundo

export const BG_ACCENT = "#FFFFFF12"; // Azul translúcido


// =========================
// Gradient Palette
// =========================


// =========================
// Gradient Palette
// =========================

// BLUE GRADIENTS
export const GRADIENT_MAIN =
  "linear-gradient(135deg, #0B2054 0%, #153B88 50%, #5279C5 100%)";

export const GRADIENT_BLUE_SOFT =
  "linear-gradient(180deg, #2455A5 0%, #5279C5 50%, #91A9D8 100%)";

export const GRADIENT_BLUE_DEEP =
  "linear-gradient(135deg, #07183F 0%, #102D70 55%, #2455A5 100%)";

export const GRADIENT_BLUE_GLOW =
  "radial-gradient(circle at 50% 30%, #5279C570 0%, #102D70 75%)";


// PINK GRADIENTS
export const GRADIENT_PINK =
  "linear-gradient(135deg, #FBE5EF 0%, #E9AFC8 50%, #CD82A5 100%)";

export const GRADIENT_PINK_SOFT =
  "linear-gradient(180deg, #FFF7FA 0%, #FBE5EF 50%, #F2C5D9 100%)";

export const GRADIENT_PINK_DEEP =
  "linear-gradient(135deg, #CD82A5 0%, #E9AFC8 55%, #FBE5EF 100%)";


// SILVER GRADIENT
export const GRADIENT_SILVER =
  "linear-gradient(135deg, #F8F8FC 0%, #C4C9D8 50%, #FFFFFF 100%)";


// MAGICAL GLOW
export const GRADIENT_GLOW =
  "radial-gradient(circle at 50% 30%, #FFFFFF70 0%, transparent 65%)";


// =========================
// Primary Palette
// =========================

export const PRIMARY = "#2455A5"; // Azul rey luminoso

export const PRIMARY_DARK = "#102D70"; // Azul profundo

export const PRIMARY_LIGHT = "#5279C5"; // Azul claro


// =========================
// Pink Palette
// =========================

export const PINK = "#E9AFC8"; // Rosa pastel

export const PINK_DARK = "#CD82A5"; // Rosa empolvado intenso

export const PINK_LIGHT = "#FBE5EF"; // Rosa muy claro


// =========================
// Silver Palette
// =========================

export const SILVER = "#C4C9D8"; // Plata suave

export const SILVER_LIGHT = "#E9EBF2"; // Plata clara

export const SILVER_DARK = "#929BB2"; // Plata grisácea

export const SILVER_METALLIC =
  "linear-gradient(135deg, #F8F8FC 0%, #C4C9D8 45%, #FFFFFF 60%, #929BB2 100%)";


// =========================
// Neutral Palette
// =========================

export const WHITE = "#FFFFFF";

export const IVORY = "#F8F4F0"; // Marfil para recuadros

export const TEXT_PRIMARY = "#F8F4F0"; // Marfil sobre azul

export const TEXT_SECONDARY = "#C4C9D8"; // Plata para textos secundarios

export const BORDER = "#D8C9DC"; // Plata rosada

export const DIVIDER = "#758BB9"; // Azul plata

export const SHADOW =
  "0px 10px 30px rgba(3, 12, 40, 0.35)";

export const MAGIC_GLOW =
  "0 0 30px rgba(233, 175, 200, 0.30)";

export const STORY_DIVIDER = "#AEB9D2";


const MAIN_TYPO = "alex-brush-regular";
const SECOND_TYPO = "cormorant-garamond-400";
const BODY_TYPO = "montserrat-400";

const MEDIA_KEY = "invitacion-xv-valeria-serrato";
const EMPTY_ASSET = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E";


// const colores = [
//   { nombre: "Rosa", hex: "#CC929F" },
//   { nombre: "Menta", hex: "#C8E1C1" },
//   { nombre: "Borgoña", hex: "#71334D" },
//   { nombre: "Oxford", hex: "#3D4143" },
// ];
const calendarButtonProps = {
    variant: "outlined" as const,
    sx: {
        borderRadius: "999px",
        px: 4,
        py: 1.5,
        textTransform: "none",
        fontFamily: BODY_TYPO,
        borderColor: PRIMARY,
        color: PRIMARY,
    },
};
const COUNTDOWN_DATE = new Date(2026, 11, 26);
const RSVP_DATE_LINE = new Date(2026, 11, 26);
const INVITATION_ID = 58;
const URL_SONG = `${URL_REPO}canciones/Barbie - 12 Dancing Princesses.mp3`;
const XVValeriaSerrato = () => {
    const isSmallScreen = useMediaQuery('(max-width:600px)');
   const [guest, setGuest] = useState<Guest | null>(null);
  const [searchParams] = useSearchParams();
  const invitedGuests: number = useMemo(() => {
    const num = Number(searchParams.get("number"));
    return isNaN(num) ? 1 : num;
  }, [searchParams]);
  const guestId: number | undefined = useMemo(() => {
      const num = Number(searchParams.get("id"));
      return isNaN(num) ? undefined : num;
    }, [searchParams]);
  const [showIntro, setShowIntro] = useState(true);
  const [cloudAssets, setCloudAssets] = useState<InvitationAsset[]>([]);

  useEffect(() => {
    getAssets(MEDIA_KEY).then(setCloudAssets).catch(() => setCloudAssets([]));
    
  }, []);

  const assetUrl = (kind: string, index = 0) =>
    cloudAssets.filter((asset) => asset.assetKind === kind)[index]?.secureUrl ?? EMPTY_ASSET;

   const galleryImages = cloudAssets
    .filter((asset) => asset.assetKind === "gallery")
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((asset) => asset.secureUrl);
 const minigalleryImages = cloudAssets
    .filter((asset) => asset.assetKind === "mini-gallery")
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((asset) => asset.secureUrl);

    useEffect(() => {
        const fetchGuest = async () => {
          if (guestId) {
            try {
              const data = await getGuestById(guestId, INVITATION_ID);
              console.log("Fetched guest data:", data);
              setGuest(data);
            } catch (error) {
              console.error("Error fetching guest:", error);
            }
          }
        };
    
        fetchGuest();
      }, [guestId]);

  const dresscode: DressCodeProps = {
  mainTypo: `${MAIN_TYPO}`,
  bodyTypo: BODY_TYPO,
  color: "white",
  type: 3,
  title: "Formal",
  fontSize: "2rem",
  image:assetUrl("icon",1),
  imageSize:"200px",
  hideWhite:true,
  omitColorsLabel:"Color azul reservado para la quinceañera",

};

  const eventCards: EventCardProps[] = [
    { eventName: "Recepción", 
      date: new Date(2026, 3, 11, 21, 0, 0),
     locationName: "La Cascada Eventos",
     address: "Blvd. Jesús García Morales 335, San Isidro, Hermosillo, Son.", 
     size: 6, color: PRIMARY_DARK,
      icon: assetUrl("reception",0), 
      iconSize: "180px",
       mainTypo: MAIN_TYPO, 
       bodyTypo: BODY_TYPO, 
       href: "https://maps.app.goo.gl/fd928vLoKMF9xDX68", 
       fontSize: "45px",
        colorButton: PRIMARY,
         bgColor: BG_MAIN },
  ];

  
   const musicRef = useRef<MusicFabPlayerHandle>(null);
  const handleEnter = () => {
    musicRef.current?.play();
    setTimeout(() => {
      setShowIntro(false);
    }, ENVELOPE_OPEN_MS);
  };
  

  return (
    <div
      style={{
        backgroundColor: BG_MAIN,
        maxWidth: "100%",
        overflowY: "auto",
        overflowX: "hidden",
        color: TEXT_PRIMARY,
      }}
    >

        <MusicFabPlayer
              ref={musicRef}
              src={URL_SONG}
              backgroundColor={PINK_DARK}
            />
      <EnvelopeIntro
        open={showIntro}
        onEnter={handleEnter}
        // musicRef={musicRef}
        sealImage={assetUrl("seal")}
        envelopeColor={BG_ACCENT}
        overlayColor={BG_SECTION}
        envelopeHighlight={PRIMARY_LIGHT}
        shadowColor={SHADOW}
      ></EnvelopeIntro>

<Box
  id="portada"
  sx={{
    position: "relative",
    width: "100%",
    minHeight: "100svh",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    bgcolor: BG_MAIN,
    color: "#F7F2F8",
  }}
>
  {/* Fotografía */}
  <Box
    component="img"
    src={assetUrl("cover",0)}
    alt="Sesión fotográfica de Daniela"
    sx={{
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: isSmallScreen ? "55% 50%" : "center 45%",
    }}
  />

  {/* Capa violeta */}
  <Box
    sx={{
      position: "absolute",
      inset: 0,
      bgcolor: "rgba(53, 32, 63, 0.25)",
    }}
  />

  {/* Contenido */}
  <Stack
    alignItems="center"
    justifyContent="center"
    textAlign="center"
    spacing={2}
    sx={{
      position: "relative",
      zIndex: 1,
      width: "100%",
      px: 3,
      py: 8,
      animation: "portadaEntrada 1.2s ease-out both",
      "@keyframes portadaEntrada": {
        from: {
          opacity: 0,
          transform: "translateY(18px)",
        },
        to: {
          opacity: 1,
          transform: "translateY(0)",
        },
      },
    }}
  >
    <Typography
    className={SECOND_TYPO}
      sx={{
        
       
        letterSpacing: "0.35em",
      }}
    >
      MIS XV AÑOS
    </Typography>

  

    <Typography
      className={MAIN_TYPO}
      translate="no"
      sx={{
       
        fontSize: {
          xs: "clamp(4rem, 16vw, 5.5rem)",
          md: "7rem",
        },
        lineHeight: 1.15,
        fontWeight: 400,
        color: "#F7F2F8",
      }}
    >
      Valentina Serrato
    </Typography>
  <Box
      sx={{
        width: 48,
        height: "1px",
        bgcolor: "#F7F2F8",
      }}
    />

    <Typography
    className={BODY_TYPO}
      sx={{
        //  fontFamily: "'Bodoni Moda', serif",
         color: "#F7F2F8",
        letterSpacing: "0.22em",
        mt: 3,
        fontSize:"1.5rem"
      }}
    >
      26 DICIEMBRE 2026
    </Typography>

    
  </Stack>

 
</Box>
       <Box
      component="section"
      sx={{
        width: "100%",
        position: "relative",
        overflow: "hidden",
        background: BG_MAIN,
        py: { xs: 8, sm: 10 },
        px: 2,
        display: "flex",
        justifyContent: "center",
      }}
    >
      {/* Decorative glow */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: MAGIC_GLOW,
          pointerEvents: "none",
        }}
      />

      {/* Main composition */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          maxWidth: 420,
          height: { xs: 430, sm: 500 },
          mx: "auto",
        }}
      >
        {/* Photo frame */}
        <Box
          sx={{
            position: "absolute",
            width: "68%",
            top: "-8%",
            right: "5%",
            zIndex: 1,
            transform: "rotate(7deg)",
            p: "9px",
            pb: "22px",
            background: IVORY,
            boxShadow: "0px 12px 28px rgba(0,0,0,0.30)",
            border: `1px solid ${SILVER_LIGHT}`,
          }}
        >
          <Box
            component="img"
            src={assetUrl("middle-image",2)}
            alt="Valeria"
            sx={{
              display: "block",
              width: "100%",
              aspectRatio: "1 / 1",
              objectFit: "cover",
              objectPosition: "top top",
            }}
          />
        </Box>

        {/* Phrase card */}
        <Box
          sx={{
            position: "absolute",
            width: "65%",
            minHeight: 170,
            left: "3%",
            bottom: "7%",
            zIndex: 2,
            transform: "rotate(-4deg)",
            background: GRADIENT_PINK_SOFT,
            boxShadow: SHADOW,
            border: `1px solid ${SILVER_LIGHT}`,
            p: 2.5,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          {/* Crown */}
          <Box
            component="img"
            src={assetUrl("ornament")}
            alt=""
            sx={{
             
              height: 50,
              objectFit: "contain",
              mb: 1,
            }}
          />

          {/* Main phrase */}
          <Typography
            className={SECOND_TYPO}
            sx={{
              color: BG_MAIN,
              fontSize: "1.35rem",
              lineHeight: 1.2,
              textAlign: "center",
            }}
          >
           Quince años de recuerdos, sonrisas y sueños que hoy se convierten en una celebración inolvidable.
          </Typography>

          {/* Phrase continuation */}
        
            <Typography
              className="SECOND_TYPO"
              sx={{
                mt: 1.5,
                color: PINK_DARK,
                fontSize: "0.95rem",
                lineHeight: 1.5,
              }}
            >
            
            </Typography>
        
        </Box>

        {/* Small decorative sparkles */}
         <Box
    component="img"
    src={assetUrl("ornament", 2)}
    alt=""
    sx={{
      position: "absolute",
      top: "15%",
      left: "10%",
      width: "75%",
      transform: "scaleX(-1)",
      opacity: 0.75,
      pointerEvents: "none",
    }}
  />

         <Box
    component="img"
    src={assetUrl("ornament", 2)}
    alt=""
    sx={{
      position: "absolute",
      bottom: "15%",
      left: "30%",
      width: "75%",
      transform: "scaleX(-1)",
      opacity: 0.75,
      pointerEvents: "none",
    }}
  />
      </Box>
    </Box>
     
      <ImageMiddle bgPosition="50%" height="70vh" bgImage={assetUrl("middle-image")}></ImageMiddle>
      <Box
        sx={{
          backgroundImage:`url(${assetUrl("background")})`,
          backgroundSize:"cover",
          padding: "50px 20px",
          height:"70vh",
          display:"flex",
          alignItems:"center"
        }}
      >
        <Grid container justifyContent="center" padding={2}>
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
            <Box
              textAlign="center"
              sx={{
                width: "100%",
                position: "relative",
               
              }}
            >
            
              
              <Grid container spacing={2} justifyContent="center" >
               <Grid
                  size={{ xs: 12, sm: 12, md: 12, lg: 12 }}
                  display="flex"
                  justifyContent="center"
                >
                  <Box
                    component="img"
                    src={assetUrl("ornament", 1)}
                    sx={{
                      height: { xs: 50, md: 150 },
                     
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                  <Fade direction="up">
                    <Typography
                      className={`${BODY_TYPO}`}
                      mb={2}
                      lineHeight={1.5}
                    >
                      Con el amor y la guía de quienes<br></br> han acompañado
                      cada paso de mi vida...
                    </Typography>

                    <Typography
                      className={SECOND_TYPO}
                      sx={{
                        mb: 2,
                        mt: 2,
                        color: PRIMARY_DARK,
                      }}
                    >
                      Mis Padres
                    </Typography>
                  </Fade>
                </Grid>

                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                  <Fade direction="up">
                    <Typography
                      variant="h1"
                      className={`${MAIN_TYPO} tex-`}
                      sx={{
                        fontSize: "2rem",
                        lineHeight: 1,
                        color: TEXT_SECONDARY,
                      }}
                    >
                      Agustin Serrato Argumedo
                    </Typography>
                  </Fade>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                  <Fade direction="up">
                    <Typography
                      variant="h1"
                      className={`${MAIN_TYPO} tex-`}
                      sx={{
                        fontSize: "1.5rem",
                        lineHeight: 1,
                        color: TEXT_SECONDARY,
                      }}
                    >
                      Y
                    </Typography>
                  </Fade>
                </Grid>

                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                  <Fade direction="up">
                    <Typography
                      variant="h1"
                      className={`${MAIN_TYPO}`}
                      translate="no"
                      sx={{
                        fontSize: "2rem",
                        lineHeight: 1,
                        color: TEXT_SECONDARY,
                        fontFeatureSettings: '"liga" 0, "locl" 0',
                      }}
                    >
                    Saira Janneth Rascon Barraza
                    </Typography>
                  </Fade>
                </Grid>
              </Grid>

              <Grid container justifyContent="center">
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                  <Fade direction="up">
                    <Typography
                      className={BODY_TYPO}
                      sx={{ mt: 2 }}
                      lineHeight={1.5}
                    >
                      Con inmenso amor, agradecen el honor de acompañarnos en
                      este día tan especial.
                    </Typography>
                  </Fade>
                </Grid>
                <Grid
                  size={{ xs: 12, sm: 12, md: 12, lg: 12 }}
                  display="flex"
                  justifyContent="center"
                >
                  <Box
                    component="img"
                    src={assetUrl("ornament", 1)}
                    sx={{
                      height: { xs: 50, md: 150 },
                      mb: 2,
                    }}
                  />
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Box>
  <CountDown 
                eventDate={COUNTDOWN_DATE}
                bgImage={assetUrl("background",1)}
                typoHeader={MAIN_TYPO}
                typoCountdown={BODY_TYPO}
                fontSize="40px" 
                marginTop="5px"
          padding="1em"
                alignItems="end"
                >  
            </CountDown>
             <Box
      component="section"
      sx={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        background:GRADIENT_PINK_DEEP,
        py: { xs: 9, sm: 12 },
        px: 3,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Background glow */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: MAGIC_GLOW,
          pointerEvents: "none",
        }}
      />

      {/* Decorative stars */}
      
      <Typography
        sx={{
          position: "absolute",
          bottom: "15%",
          right: "10%",
          color: SILVER,
          fontSize: 30,
        }}
      >
        {/* ✦ */}
      </Typography>

      {/* Ivory card */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          maxWidth: 380,
          background: IVORY,
          px: { xs: 3, sm: 4 },
          py: { xs: 5, sm: 6 },
          textAlign: "center",
          boxShadow: SHADOW,
          border: `1px solid ${SILVER}`,
          outline: `1px solid ${SILVER_LIGHT}`,
          outlineOffset: "-7px",
        }}
      >
        {/* Top ornament */}
        {/* <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <Box
            component="img"
            src={assetUrl("ornament",1)}
            alt="Corona ornamental"
            sx={{
              width: 90,
              height: 48,
              objectFit: "contain",
            }}
          />
        </Box> */}

        {/* Small heading */}
        <Typography
        className={BODY_TYPO}
          sx={{
            color: "black",
            fontSize: "0.7rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            mb: 1,
          }}
        >
          Con especial cariño
        </Typography>

        {/* Main title */}
        <Typography
          className={SECOND_TYPO}
          sx={{
            color: BG_MAIN,
            fontSize: { xs: "1.5rem", sm: "2.6rem" },
            lineHeight: 1.15,
            textTransform:"uppercase"
          }}
        >
          Mis padrinos
        </Typography>

        {/* Divider */}
       <Box
            component="img"
            src={assetUrl("ornament",1)}
            alt="Corona ornamental"
            sx={{
              width: 90,
              height: 48,
              objectFit: "contain",
            }}
          />

        {/* Godparents names */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          
            <Typography
             
              className={MAIN_TYPO}
              sx={{
                color: BG_MAIN,
                fontSize: { xs: "1.65rem", sm: "1.85rem" },
                lineHeight: 1.3,
              }}
            >
              Ana Dolores Rascon Barraza
            </Typography>
             <Typography
              
               className={MAIN_TYPO}
              sx={{
                color: BG_MAIN,
                fontSize: { xs: "1.65rem", sm: "1.85rem" },
                lineHeight: 1.3,
              }}
            >
              Lazaro Teran Teran
            </Typography>
         
         
        </Box>

        {/* Closing phrase */}
        <Typography
        className={BODY_TYPO}
          sx={{
            mt: 3.5,
            color: "black",
            fontFamily: "inherit",
            fontSize: "0.83rem",
            lineHeight: 1.8,
            fontStyle: "italic!important",
            px: 1,
          }}
        >
          Gracias por acompañarme y ser parte de este
          momento tan especial de mi vida.
        </Typography>

        {/* Bottom ornament */}
        
      </Box>
    </Box>
      <Box
  sx={{
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: 0,
    p: 2,
    overflow: "hidden",
    background: GRADIENT_BLUE_GLOW,
  }}
>
  {/* Brillos de fondo */}
  <Box
    component="img"
    src={assetUrl("ornament", 2)}
    alt=""
    sx={{
      position: "absolute",
      top: "15%",
      left: "10%",
      width: "75%",
      transform: "scaleX(-1)",
      opacity: 0.75,
      pointerEvents: "none",
    }}
  />

  {/* Destello izquierdo */}
  <Box
    component="img"
    src={assetUrl("ornament", 2)}
    alt=""
    sx={{
      position: "absolute",
      top: "45%",
      left: -15,
      width: 65,
      pointerEvents: "none",
      zIndex: 2,
    }}
  />

  {/* Destello inferior derecho */}
  <Box
    component="img"
    src={assetUrl("ornament", 2)}
    alt=""
    sx={{
      position: "absolute",
      bottom: 0,
      right: 5,
      width: 200,
      pointerEvents: "none",
      zIndex: 2,
    }}
  />

{/* Fotografía superior derecha */}
<Box
  sx={{
    width: "65%",
    alignSelf: "flex-end",
    position: "relative",
    zIndex: 1,
    mr: 1,
    p: 0.6,
    backgroundColor: "#F8F4F0",
    
    boxShadow: "0 8px 22px rgba(0,0,0,0.25)",
    transform: "rotate(1deg)",
  }}
>
  <Box
    component="img"
    src={minigalleryImages[1]}
    alt=""
    sx={{
      display: "block",
      width: "100%",
      aspectRatio: "4 / 3",
      objectFit: "cover",
      
    }}
  />
</Box>

{/* Fotografía inferior izquierda */}
<Box
  sx={{
    width: "60%",
    alignSelf: "flex-start",
    position: "relative",
    zIndex: 1,
    ml: 0,
    mt: 2,
    p: 0.6,
    backgroundColor: "#F8F4F0",
  
    boxShadow: "0 8px 22px rgba(0,0,0,0.25)",
    transform: "rotate(-1deg)",
  }}
>
  <Box
    component="img"
    src={minigalleryImages[0]}
    alt=""
    sx={{
      display: "block",
      width: "100%",
      aspectRatio: "4 / 3",
      objectFit: "cover",
   
    }}
  />
</Box>

</Box>
       <Box
 id="ubicacion"
  component="section"
  sx={{
    
    position: "relative",
    minHeight: "70svh",
    overflow: "hidden",
    background: GRADIENT_GLOW,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    px: { xs: 2, md: 4 },
    py: { xs: 8, md: 12 },
  }}
>
  
 
  <Stack
    sx={{
      position: "relative",
      zIndex: 2,
      width: "100%",
      maxWidth: 500,
      alignItems: "center",
    }}
  >
   
{/* =========================
    RECEPTION CARD
========================= */}

<Box
  sx={{
    position: "relative",
    width: "100%",
    maxWidth: 370,
    mx: "auto",
    background: IVORY,
    border: `1px solid ${SILVER}`,
    outline: `1px solid ${SILVER_LIGHT}`,
    outlineOffset: "-7px",
    boxShadow: SHADOW,
    px: 3,
    py: 4,
    textAlign: "center",
  }}
>
  {/* Icono recepción */}
  <Box
    component="img"
    src={eventCards[0].icon}
    alt="Recepción"
    sx={{
      width: 135,
      height: 105,
      objectFit: "contain",
      mb: 1,
    }}
  />

  {/* Encabezado */}
  <Typography
  className={BODY_TYPO}
    sx={{
      color: PINK_DARK,
      fontSize: "0.7rem",
      letterSpacing: "0.22em",
      textTransform: "uppercase",
    }}
  >
    Celebremos juntos
  </Typography>

  <Typography
   className={SECOND_TYPO}
   
    sx={{
      color: BG_MAIN,
      fontSize: "2.7rem",
      lineHeight: 1.2,
      mt: 0.5,
    }}
  >
    Recepción
  </Typography>

  {/* Separador */}
  <Box
    sx={{
      width: "55%",
      height: "1px",
      background: SILVER,
      mx: "auto",
      my: 2.5,
    }}
  />

  {/* Nombre del salón */}
  <Typography
  className={BODY_TYPO}
    sx={{
      color: BG_MAIN,
      fontSize: "1.1rem",
      fontWeight: 600,
      mb: 1,
    }}
  >
    {eventCards[0].locationName}
  </Typography>

  {/* Dirección */}
  <Typography
    sx={{
      color: "black" ,
      fontSize: "0.82rem",
      lineHeight: 1.6,
      mb: 2.5,
      px: 1,
    }}
  >
    {eventCards[0].address}
  </Typography>

  {/* Hora */}
  <Box
    sx={{
      width: "100%",
      
      py: 2,
      mb: 2.5,
    }}
  >
    <Typography
    className={BODY_TYPO}
      sx={{
        color: BG_MAIN,
        fontSize: "0.9rem",
        letterSpacing: "0.2em",
        mb: 0.5,
      }}
    >
      HORA DE RECEPCIÓN
    </Typography>

    <Typography
    className={SECOND_TYPO}

      sx={{
        color: BG_MAIN,
        fontSize: "2rem",
        lineHeight: 1.2,
      }}
    >
      09:00 PM
    </Typography>
  </Box>

  {/* Botón ubicación */}
  <Button
    component="a"
    href={eventCards[0].href}
    target="_blank"
    fullWidth
    startIcon={<LocationOnOutlinedIcon />}
    sx={{
      background: BG_MAIN,
      color: IVORY,
      borderRadius: "30px",
      py: 1.2,
      textTransform: "none",
      fontSize: "0.85rem",
      "&:hover": {
        background: PRIMARY,
      },
    }}
  >
    Ver ubicación
  </Button>

  {/* Separador calendario */}
  <Box
    sx={{
      display: "flex",
      justifyContent:"center",
      alignItems: "center",
      gap: 1.5,
      my: 2.5,
    }}
  >
    <Box
                    component="img"
                    src={assetUrl("ornament", 1)}
                    sx={{
                      height: { xs: 50, md: 150 },
                     
                    }}
                  />
  </Box>

  {/* Botón calendario */}
     <Box mt={2}>
                  <Typography textAlign={"center"} className={`${BODY_TYPO}`} sx={{color:PRIMARY_DARK, fontSize:"1rem", letterSpacing:"2px", textTransform:"uppercase", mb:1,fontStyle:"italic"}}>
                      No queremos que te pierdas este día
                      </Typography>
                  <Box display={"flex"} justifyContent={"center"}>
                      <CalendarButton
                          title="XV Valeria Serrato"
                          startDate="20261226T210000"
                          endDate="20261227T020000"
                          location="Eventos el Marques"
                          
                          // fileName="boda-valentina-sebastian"
                          buttonProps={calendarButtonProps}
                          />
                  </Box>
              </Box>
</Box>

  </Stack>

             
</Box>
      
      <ImageMiddle bgPosition="50%" height="80vh" bgImage={assetUrl("middle-image",1)}></ImageMiddle>
      <div
        style={{
          background: GRADIENT_PINK_SOFT,
          padding: "50px 20px",
        }}
      >
        <Grid container justifyContent="center" padding={2}>
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
            <Box
              textAlign="center"
              sx={{
                width: "100%",
                position: "relative",
              }}
            >
              
        

              <Box>
                <Container maxWidth="md">
                  <Stack spacing={3} alignItems="center" textAlign="center">
                    <Typography
                      fontSize={"2rem"}
                      className={MAIN_TYPO}
                      color={PRIMARY_DARK}
                    >
                      Sugerencia de regalos
                    </Typography>
                     <Typography
                      maxWidth={650}
                      className={BODY_TYPO}
                      lineHeight={1.5}
                      color={"black"}
                    >
                     El mejor regalo es compartir este día contigo. 
                    </Typography>
                    <Box display={"flex"} justifyContent={"center"} alignItems={"center"}>
 <Box
                      component="img"
                      src={assetUrl("icon",0)}
                      alt="Sobre"
                      sx={{
                        width: { xs: 120, md: 110 },
                      }}
                    />
                 
                    
                    </Box>
                   
                    <Typography
                      maxWidth={650}
                      className={BODY_TYPO}
                      lineHeight={1.5}
                      color={"black"}
                    >
                      Si deseas obsequiarme algo, agradeceré regalos o sobre.
                    </Typography>
                   
<Fade direction="up" triggerOnce={true}>
              <img src={assetUrl("ornament",1)} style={{ height: "50px" }} />
            </Fade>
                  
                  </Stack>
                </Container>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </div>

      <Box  padding={2} sx={{backgroundImage:`url(${assetUrl("background")})`,backgroundSize:"cover"}}>
        <Box
          textAlign="center"
          sx={{
            width: "100%",
            position: "relative",
            alignItems:"center",
            display:"flex"
          }}
        >
          
          
           
  
          <Box
          display="flex"
          justifyContent="center"
          alignItems={"center"}
          sx={{
            my: 8,
          }}
        >
          
          <Box
            sx={{
              width: {
                xs: "88%",
                sm: 340,
              },
              background: GRADIENT_MAIN,
              borderRadius: "180px 180px 0 0",
              px: 4,
              py: 6,
              textAlign: "center",
              boxShadow: `0px 18px 40px ${SHADOW}`,
            }}
          >
            <Typography
            className={BODY_TYPO}
              sx={{
                
                color: "#FFF",
                letterSpacing: ".28em",
                fontSize: ".8rem",
                textTransform: "uppercase",
                lineHeight: 1.8,
              }}
            >
              Hemos
              <br />
              Reservado
            </Typography>

            <Typography
            className={MAIN_TYPO}
              sx={{
                mr:3,
                color: "#FFF",
                fontSize: {
                  xs: "3rem",
                  md: "5rem",
                },
                lineHeight: 1,
                my: 2,
              }}
            >
              {guest ? guest.totalAssigned : invitedGuests}
            </Typography>

            <Typography
            className={BODY_TYPO}
              sx={{
                
                color: "#FFF",
                letterSpacing: ".18em",
                fontSize: ".8rem",
                textTransform: "uppercase",
                lineHeight: 1.8,
              }}
            >
              Lugares para
              <br />
              celebrar juntos
            </Typography>
            <Typography
            className={MAIN_TYPO}
              sx={{
                
                color: "#FFF",
                
                fontSize: "2rem",
             
                lineHeight: 1.8,
                mt: 2,
              }}
            >
              Confirma tu asistencia
            </Typography>
            <RSVPForm
            hidePhoneNumberInput={true}
              padding={1}
              guest={guest || undefined}
              dateLine={RSVP_DATE_LINE}
              textColor={"white"}
              colorButton={"white"}
              bgColor={"inherit"}
              mainTypo={SECOND_TYPO}
              bodyTypo={BODY_TYPO}
              count={invitedGuests}
              color={"white"}
              guestId={guestId}
              invitationId={INVITATION_ID}
              qrActive={false}
              transparencyButton={true}
              fontSize="2rem"
              hideLabelAssignedPeople={true}
              hideTitle={true}
            ></RSVPForm>
          </Box>
        </Box>
        </Box>
      </Box>

      <div
        style={{
          background:GRADIENT_PINK_DEEP,
          padding: "50px 20px",
        }}
      >
        <Box sx={{ backgroundColor: BG_SECTION, mb:4 }}>
          <DressCode {...dresscode}></DressCode>
         <Grid paddingBottom={2}>
            <Fade direction="up">
              <Adornment image={assetUrl("ornament",1)} width={"150px"} />
            </Fade>
          </Grid>
          
        </Box>
       
      </div>
  <Box
      sx={{
        width: "100%",
        minHeight: "80vh",
        boxSizing: "border-box",
        px: 3,
        // pt: 2,
        // pb: 4,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* GALERÍA */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 390,
          mx: "auto",
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gridTemplateRows: "repeat(2, 1fr)",
          gap: 1.5,
          alignItems: "center",
        }}
      >
        {/* FOTO PRINCIPAL */}
        <Box
          sx={{
            gridColumn: "1",
            gridRow: "1 / 3",
            height: { xs: 310, sm: 390 },
            transform: "rotate(-2deg)",
            p: 0.5,
            backgroundColor: "#F8F4F0",
            // borderRadius: "17px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
          }}
        >
          <Box
            component="img"
            src={galleryImages[0]}
            alt={"photos[0].alt"}
            sx={photoFrame}
          />
        </Box>

        {/* FOTO SUPERIOR DERECHA */}
        <Box
          sx={{
            gridColumn: "2",
            gridRow: "1",
            height: { xs: 185, sm: 230 },
            transform: "rotate(2deg)",
            p: 0.5,
            backgroundColor: "#F8F4F0",
            // borderRadius: "17px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
          }}
        >
          <Box
            component="img"
            src={galleryImages[1]}
            alt={"photos[1].alt"}
            sx={photoFrame}
          />
        </Box>

        {/* FOTO INFERIOR DERECHA */}
        <Box
          sx={{
            gridColumn: "2",
            gridRow: "2",
            height: { xs: 185, sm: 230 },
            transform: "rotate(-1deg)",
            p: 0.5,
            backgroundColor: "#F8F4F0",
            // borderRadius: "17px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
          }}
        >
          <Box
            component="img"
            src={galleryImages[2]}
            alt={"galeri2"}
            sx={photoFrame}
          />
        </Box>
      </Box>

      {/* FRASE FINAL */}
      <Typography
        className={MAIN_TYPO}
        sx={{
          mt: 5,
          mx: "auto",
          maxWidth: 350,
          color: "#F8F4F0",
          fontSize: { xs: "2rem", sm: "2.5rem" },
          lineHeight: 1.15,
          textAlign: "center",
          textShadow: "0 2px 8px rgba(255,255,255,0.25)",
        }}
      >
        Lo más bonito de este día será compartirlo con quienes hacen mi vida
        especial
      </Typography>
    </Box>
      
      <FooterInvites bgColor={BG_SECTION} color={TEXT_PRIMARY}></FooterInvites>
    </div>
  );
};
export default  XVValeriaSerrato;
