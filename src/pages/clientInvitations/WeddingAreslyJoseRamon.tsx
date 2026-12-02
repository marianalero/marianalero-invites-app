import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { GiftListProps } from "../../models/component/giftList";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import Grid from "@mui/material/Grid2";
import FooterInvites from "../../components/Footer/FooterInvites";
import ImageMiddle from "../../components/ImageMiddle/ImageMiddle";
import MusicFabPlayer, {
  MusicFabPlayerHandle,
} from "../../components/MusicFabPlayer/MusicFabPlayer";
import { URL_REPO } from "../../config";
import {
  Box,
  Button,
  Container,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import RSVPForm from "../../components/RSVP/RSVPForm";

import { Fade } from "react-awesome-reveal";
import { CustomizedTimelineProps } from "../../components/TimeLine/Timeline";

import dayjs from "dayjs";


import CalendarButton from "../../components/CalendarButton/CalendarButton";
import { getGuestById } from "../../services/guestApiClient";
import { Guest } from "../../models/guest";
import Gallery from "../../components/Gallery/Gallert";
import EditorialCountdown from "../../components/EditorialCountdown";
import { getAssets } from "../../services/mediaApiClient";
import type { InvitationAsset } from "../../models/invitationAsset";
import {
  AccessTimeRounded,
  LocationOnOutlined,
} from "@mui/icons-material";
import InvitationIntro from "../../components/Intro/InvitationIntro/InvitationIntro";
import { useSnackbar } from "../../context/snackbarContext";

import Cover from "../../components/Cover/CoverImage/Cover";
const INVITATION_ID = 57;


const MEDIA_KEY = "invitacion-aresly-jose-ramon";
const EMPTY_ASSET =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E";
// 🎨 BACKGROUNDS
const BG_MAIN = "#FFFDF8";       // Blanco cálido
const BG_SECTION = "#6B7443";    // Verde olivo
const BG_ACCENT = "#D8C3A5";     // Beige

const TITLE_COLOR = "#6B7443";   // Verde olivo
const TEXT_PRIMARY = "#6B7443"; // Verde olivo



const BORDER_COLOR = "#D8C3A5"; // Beige

const DECORATION = "#F4B6CC";   // Rosa bebé

const SHADOW_COLOR = "rgba(74, 83, 43, .12)";

const MAIN_TYPO = "alex-brush-regular";
const SECONDARY_TYPO = "lora";
const BODY_TYPO = "montserrat-400";

const COUNTDOWN_DATE = new Date(2027, 1, 12);
const RSVP_DATE_LINE = new Date(2027, 0, 12);
const colores = [
 
  { nombre: "Rojo", hex: "#950C13" },
  { nombre: "Beige", hex: "#E2CEB6" },
  { nombre: "Verde Olivo", hex: TITLE_COLOR },
];
const URL_SONG = `${URL_REPO}canciones/Un Pacto Con Dios.mp3`;
const giftListData: GiftListProps = {
  title: "Lluvia de Sobres",

  mainTypo: MAIN_TYPO,
  bodyTypo: BODY_TYPO,
  textColor: TEXT_PRIMARY,
  bgColor: "#FFFFFF",
  showEnvelope: true,
  envelopeMainTypo: SECONDARY_TYPO,
  envelopeFontSize: "1.5rem",
  envelopePhrase:
    "En la recepción habrá un espacio asignado para sus buenos deseos",
  secondPhrase:
    "Para quienes prefieran la comodidad digital, les compartimos nuestros datos:",
  envelopeTitleColor: TEXT_PRIMARY,
  bankDetails: [
    {
      numbers: [
        {
          numberType: "N. Tarjeta",
          number: "4152313971324335",
        },
      ],
      bank: "BBVA Débito",
      name: "Aresly Gpe Molina Vázquez",
      textColor: TEXT_PRIMARY,
      bodyTypo: BODY_TYPO,
      bgColor: "white",
      outlineColor: true,
      mainTypo: MAIN_TYPO,
    },
  ],
};

const calendarButtonProps = {
  variant: "outlined" as const,
  sx: {
    borderRadius: "999px",
    px: 4,
    py: 1.5,
    textTransform: "none",
    fontFamily: "Montserrat",
    borderColor: "rgba(122,95,79,.55)",
    color: TEXT_PRIMARY,
  },
};

const introSealPosition = {
  top: "65%",
  left: "50%",
  width: "100px",
  height: "100px",
  transform: "translate(-50%, -50%)",
};

const introBottomRightCornerPosition = {
  bottom: "-15px",
  right: "5px",
  width: "110px",
  height: "150px",
  opacity: ".9",
  // transform: "rotate(270deg)",
};

const introTopLeftCornerPosition = {
  top: "-10px",
  left: "-20px",
  width: "110px",
  height: "110px",
  opacity: ".9",
  // transform: "rotate(120deg)",
};



const WeddingAreslyJoseRamon = () => {
  const [searchParams] = useSearchParams();

  const invitedGuests: number | undefined = useMemo(() => {
    const num = Number(searchParams.get("number"));
    return isNaN(num) ? undefined : num;
  }, [searchParams]);

  const guestId: number | undefined = useMemo(() => {
    const num = Number(searchParams.get("id"));
    return isNaN(num) ? undefined : num;
  }, [searchParams]);


  // INTRO STATES
  const [showIntro, setShowIntro] = useState(true);
  const [showInvitation, setShowInvitation] = useState(false);
  const [guest, setGuest] = useState<Guest | null>(null);
  const musicRef = useRef<MusicFabPlayerHandle>(null);
  const { showSnackbar } = useSnackbar();
  const [cloudAssets, setCloudAssets] = useState<InvitationAsset[]>([]);

  useEffect(() => {
    getAssets(MEDIA_KEY)
      .then(setCloudAssets)
      .catch(() => setCloudAssets([]));
  }, []);

  const assetUrl = (kind: string, index = 0) =>
    cloudAssets
      .filter((asset) => asset.assetKind === kind)
      .sort((a, b) => a.sortOrder - b.sortOrder)[index]?.secureUrl ??
    EMPTY_ASSET;

  const galleryImages = [
    assetUrl("gallery", 0),
    assetUrl("gallery", 1),
  ];


//   const albumSection = {
//   title: "Nuestro álbum",
//   bodyText:
//     "Cada recuerdo cuenta. Comparte las fotos y los videos de esta noche.",
//   qrCaption: "Escanea para abrir el álbum",
//   mobileLinkText: "Ver álbum",
//   titleFontClass: MAIN_TYPO,
//   bodyFontClass: BODY_TYPO,
//   qrCaptionFontClass: SECONDARY_TYPO,
//   titleColor: TITLE_COLOR ,
//   bodyColor: TEXT_PRIMARY,
//   captionColor: TEXT_PRIMARY,
//   backgroundColor: BG_ACCENT,
//   borderColor: BORDER_COLOR,
//   borderWidth: 1,
//   borderStyle: "solid",
//   borderRadius: 2,
//   padding: { xs: 3, md: 5 },
//   maxWidth: 560,
//   cameraImage: assetUrl("icon", 8),
//   showCamera: true,
//   ornamentImage:"",
//   showOrnament: true,
//   qrSize: 168,
//   qrBackgroundColor: "#fff",
//   qrContainerColor: TITLE_COLOR,
//   qrBorderRadius: 20,
// };
  const timelineData: CustomizedTimelineProps = {
    mainTypo: MAIN_TYPO,
    bodyTypo: BODY_TYPO,
    colorPrimary: TEXT_PRIMARY,
    colorTitle: TEXT_PRIMARY,
    colorBody: TEXT_PRIMARY,
    fontSize: "50px",
    bgColor: BG_SECTION,
    events: [
      {
        eventName: "Ceremonia Religiosa",
        date: new Date(2025, 10, 17, 17, 30, 0),
        icon: assetUrl("icon", 0),
        iconSize: "80px",
      },
      {
        eventName: "Coctel",
        date: new Date(2025, 10, 16, 19, 0, 0),
        icon: assetUrl("icon", 1),
         iconSize: "70px",
      },
      {
        eventName: "Ceremonia Civil ",
        date: new Date(2025, 10, 16, 19, 30, 0),
        icon: assetUrl("icon", 2),
        iconSize: "70px",
      },
      {
        eventName: "Recepción",
        date: new Date(2025, 10, 16, 20, 0, 0),
        icon: assetUrl("icon", 3),
         iconSize: "70px",
      },
      {
        eventName: "Cena",
        date: new Date(2025, 10, 16, 20, 30, 0),
        icon: assetUrl("icon", 4),
         iconSize: "70px",
      },
      
    ],
  };

  const handleEnter = () => {
    musicRef.current?.play();
    // empieza transición invitación
    setShowInvitation(true);

    // desaparece intro después
    setTimeout(() => {
      setShowIntro(false);
    }, 900);
  };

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

  useEffect(() => {
    document.title = "Boda Aresly & José Ramón";
  }, []);

  return (
    <div
      style={{
        backgroundColor: BG_MAIN,
        maxWidth: "100%",
        overflowY: showIntro ? "hidden" : "auto",
        height: showIntro ? "100dvh" : "auto",
      }}
    >
      <MusicFabPlayer
        ref={musicRef}
        src={URL_SONG}
        backgroundColor={TEXT_PRIMARY}
      />

      <InvitationIntro
        open={showIntro}
        onEnter={handleEnter}
        musicRef={musicRef}
        title="Una celebración está por comenzar"
        brideName="Aresly"
        groomName="José Ramón"
        ampersonSymbol="&"
        namesTypo={MAIN_TYPO}
        ampersonTypo={MAIN_TYPO}
        guestTypo={BODY_TYPO}
        bodyTypo={BODY_TYPO}
        backgroundColor={BG_MAIN}
        primaryColor={TEXT_PRIMARY}
        envelopeImg={assetUrl("envelope")}
        sealImg={assetUrl("seal")}
        sealPosition={introSealPosition}
        // bottomRightCornerImg={assetUrl("ornament", 9)}
        topLeftCornerImg={assetUrl("ornament", 2)}
        bottomRightCornerPosition={introBottomRightCornerPosition}
        topLeftCornerPosition={introTopLeftCornerPosition}
        guestName={guest ? guest.fullName : ""}
        guestCount={invitedGuests}
      />

      {/* INVITACIÓN */}
      <Box
        sx={{
          opacity: showInvitation ? 1 : 0,

          filter: showInvitation ? "blur(0px)" : "blur(20px)",

          transform: showInvitation ? "scale(1)" : "scale(1.03)",

          transition: "all 1.4s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <Cover
          ourWeddingStart={true}
          weddingDate="12.FEBRERO.27"
          bgImage={assetUrl("cover")}
          brideName="Aresly"
          symbolr={"y"}
          groomName={"José Ramón"}
          className={MAIN_TYPO}
          bgSize="cover"
          overlay={true}
          fontSize="3.8rem"
          verticalPosition="bottom"
          ampersonClassName={MAIN_TYPO}
          bgPositionY="40%"
        ></Cover>
        
<Box
  sx={{
    width: "100%",
    bgcolor: BG_MAIN,
    py: { xs: 7, md: 9 },
    overflow: "hidden",
  }}
>
  <Box
    sx={{
      px: 3,
      textAlign: "center",
      color: TEXT_PRIMARY,
    }}
  >


    <Typography
      className={SECONDARY_TYPO}
      sx={{
        fontSize: { xs: "20px", md: "23px" },
        lineHeight: 1.65,
        mb: 1,
      }}
    >
      De todos los caminos que la vida
      pudo ofrecernos,
    </Typography>

    <Typography
      className={SECONDARY_TYPO}
      sx={{
        fontSize: { xs: "20px", md: "23px" },
        // fontStyle: "italic",
        lineHeight: 1.6,
       
        mb: 3,
      }}
    >
      Dios permitió que nuestros pasos
      coincidieran.
    </Typography>

    <Typography
      className={SECONDARY_TYPO}
      sx={{ fontSize: "17px" }}
    >
      Hoy elegimos caminar juntos,
    </Typography>

    <Typography
      className={MAIN_TYPO}
      sx={{
        fontSize: "43px",
        mt:2,
        color: TITLE_COLOR,
      }}
    >
      para siempre.
    </Typography>
  </Box>


</Box>

        
        <ImageMiddle
          bgPosition="30%"
          height="50vh"
          bgImage={assetUrl("middle-image", 0)}
          bgPositionY="20%"
        ></ImageMiddle>

        <Box
          sx={{
            position: "relative",
            backgroundColor: BG_ACCENT,
            
            overflow: "hidden",
          }}
        >
          {/* ================= FLORES ================= */}
           <Box
                          component="section"
                          sx={{
                              position: "relative",
                              
                              overflow: "hidden",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              py: { xs: 2, md: 12 },
                              px: { xs: 2, md: 2 },
          
                              // Fondo editorial, sin repetir las flores de portada
                              background: BG_ACCENT
                          }}
                          >
                         
                        
          
                {/* CONTENIDO */}
                <Stack
                  sx={{
                    position: "relative",
                    zIndex: 2,
                    width: "100%",
                    maxWidth: 720,
                    alignItems: "center",
                  }}
                >
                 
                  <Box
                    sx={{
                      position: "relative",
                      width: "100vw",
                      // maxWidth: 570,
          
                      // Altura proporcional a la composición
                      // En móvil la tarjeta se extiende por debajo del sobre; esta altura
                      // evita que el contenedor de la escena la recorte.
                      height: "80vh"
                    }}
                  >

             <Box
            sx={{
              position: "absolute",
              top: "10%",
              left: 25,
              zIndex: 10,
              opacity: 0.95,
            }}
          >
            <Fade direction="right" triggerOnce>
              <img
                src={assetUrl("ornament", 2)}
                style={{
                  height: 120,
                  
                }}
              />
            </Fade>
          </Box>
                    {/* TARJETA */}
                    <Box
                      sx={{
                        position: "absolute",
                        zIndex: 3,
          
                        width:"80%",
          
                        left: { xs: "50%", md: "50%" },
                        top: { xs: "10vh", md: "10vh" },
          
                        transform: "translateX(-50%)",
          
                        // El papel deja de ser una imagen con proporción fija: el fondo
                        // acompaña la altura real del contenido de la tarjeta.
                        backgroundColor: BG_MAIN,
                        backgroundImage: assetUrl("background",1),
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
          
                        filter: `
                          drop-shadow(
                            0 18px 24px rgba(70, 58, 48, 0.16)
                          )
                        `,
                      }}
                    >
                      {/* CONTENIDO DE LA TARJETA */}
                      <Stack
                        sx={{
                          py:"100px",
                          px:2,
                          alignItems: "center",
                          textAlign: "center",
                          color: TEXT_PRIMARY,
                        }}
                      >
                       
          
                        {/* Separador */}
                        
                        {/* PADRES */}
                        <Typography
                          className={BODY_TYPO}
                          sx={{
                            
                            mb: 1.5,
                           
                          
                            letterSpacing: "0.18em",
                            textTransform: "uppercase",
                            color: TEXT_PRIMARY,
                            // whiteSpace:"nowrap"
                          }}
                        >
                          Con la bendición de Dios, y de nuestros padres
                        </Typography>
          
                        <Box
                          sx={{
                            width: "100%",
                            // display: "grid",
                            // gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
                            columnGap: { xs: 1, md: 2 },
                          }}
                        >
                          {/* Familia 1 */}
                          <Stack
                            spacing={0.1}
                            alignItems="center"
                            sx={{
                              pr: { xs: 0.3, md: 1.5 },
                              
                              minWidth: 0,
                            }}
                          >
                            <Typography
                             className={`${SECONDARY_TYPO} italic`}
                              sx={{
                                
                                fontSize:"1.5rem",
                                lineHeight: 1.25,
                                color: TEXT_PRIMARY,
                                // whiteSpace:"nowrap",
                                
                              }}
                            >
                              Rosa María Vázquez Moreno
                            </Typography>
          
                            <Typography
                             className={`${SECONDARY_TYPO} italic`}
                              sx={{
                                
                                fontSize: "1.5rem",
                                lineHeight: 1.25,
                                color: TEXT_PRIMARY,
                                // whiteSpace:"nowrap"
                              }}
                            >
                              Ignacio Molina Munguía
                            </Typography>
                          </Stack>
                           <Stack alignItems="center" >
                            <Box
                          sx={{
                            width: 42,
                            height: "1px",
                            backgroundColor: DECORATION,
                            opacity: 0.8,
                            mb: { xs: 2, md: 2.5 },
                            mt: { xs: 2, md: 2.5 },
                          }}
                        />
                            </Stack>   
                          {/* Familia 2 */}
                          <Stack
                            spacing={0.25}
                            alignItems="center"
                            sx={{
                              pl: { xs: 0.8, md: 1.5 },
                              minWidth: 0,
                            }}
                          >
                            
          
                            <Typography
                             className={`${SECONDARY_TYPO} italic`}
                              sx={{
                              
                                fontSize: "1.5rem",
          
                                lineHeight: 1.25,
                                color: TEXT_PRIMARY,
                                // whiteSpace:"nowrap"
                              }}
                            >
                            Elizabeth Alejandra Esquer Durán
                            </Typography>
                             <Typography
                             className={`${SECONDARY_TYPO} italic`}
                              sx={{
                              
                                fontSize: "1.5rem",
          
                                lineHeight: 1.25,
                                color: TEXT_PRIMARY,
                                // whiteSpace:"nowrap"
                              }}
                            >
                             Enrique Esquer Cardenas
                            </Typography>
                          </Stack>
                        </Box>
          
                        {/* INVITACIÓN FORMAL */}
                        <Typography
                        className={BODY_TYPO}
                          sx={{
                            mt: { xs: 2.5, md: 3.5 },
                            
                           
                            lineHeight: 1.5,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: TEXT_PRIMARY,
                            maxWidth: 300,
                            // whiteSpace:"nowrap"
                          }}
                        >
                          Tenemos el honor de invitarlos a la celebración de nuestra union
                        </Typography>
          
                     
          
                      </Stack>
                    </Box>
          
                  
                  </Box>
                </Stack>
              </Box>

            {/* CONTADOR */}
 <Box
  sx={{
    backgroundImage: `url(${assetUrl("background")})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "50px 20px",
    position: "relative",
    isolation: "isolate",

    "&::before": {
  content: '""',
  position: "absolute",
  inset: 0,
  background: `
    linear-gradient(
      to bottom,
      rgba(29, 25, 22, 0.38) 0%,
      rgba(29, 25, 22, 0.08) 35%,
      rgba(29, 25, 22, 0.05) 65%,
      rgba(29, 25, 22, 0.18) 100%
    )
  `,
  zIndex: -1,
},
  }}
>
       
       

        <EditorialCountdown
          eventDate={COUNTDOWN_DATE}
          title={{
            fontFamily: '"Lora"',
            color: BG_MAIN,
            fontSize: "2rem",
            fontWeight: 700,
            lineHeight: 1.5,
            dateFormat: "DD MMMM YYYY",
            letterSpacing:"0",
            textTransform:"uppercase"
          }}
          number={{
            fontFamily: '"Lora"',
            color: BG_MAIN,
            fontSize: "3.6rem",
            fontWeight: 500,
          }}
          label={{
            fontFamily: '"Monserrat"',
            color: BG_MAIN,
            fontSize: ".72rem",
            fontWeight: 400,
            
            textTransform: "uppercase",
          }}
          divider={{
            color: BG_MAIN,
          }}
          responsive={{
            numberSize: "2.2rem",
            labelSize: ".65rem",
            columnGap: 2,
          }}
        />
          
      
          </Box>
        </Box>
   

        <div
          style={{
            backgroundColor: BG_MAIN,
            padding: "50px 20px",
            position: "relative",
          }}
        >
        
        <Box
            sx={{
              backgroundColor: BG_MAIN,
              paddingTop: 4,
              px: 3,
              paddingBottom: 1,
            }}
          >
            <Container maxWidth="sm">
              <Fade triggerOnce direction="up">
                <Typography
                  textAlign="center"
                  className={MAIN_TYPO}
                  sx={{
                    color: TITLE_COLOR,
                    fontSize: {
                      xs: "2.2rem",
                      md: "2.8rem",
                    },
                    mb: 1,
                  }}
                >
                 Ceremonia Religiosa
                </Typography>
              </Fade>

              <Box
                sx={{
                  width: 55,
                  height: 1,
                  bgcolor: DECORATION,
                  mx: "auto",
                  mb: 5,
                }}
              />

              <Fade triggerOnce direction="up">
                <Box
                  component="img"
                  src={assetUrl("church")}
                  sx={{
                    width: "100%",
                    maxWidth: 260,
                    display: "block",
                    mx: "auto",
                    mb: 5,
                  }}
                />
              </Fade>
              <Fade triggerOnce direction="up">
                <Typography
                  textAlign="center"
                  className={SECONDARY_TYPO}
                  sx={{
                    // fontWeight: 700,
                     color: TEXT_PRIMARY,
                    fontSize: "1.4rem",
                    mb: 1,
                  }}
                >
                  Parroquia Santa Elena de la Cruz

                </Typography>

                <Typography
                  textAlign="center"
                  className={BODY_TYPO}
                  sx={{
                    // color: TEXT_PRIMARY,
                    // opacity: .75,
                    lineHeight: 1.8,
                    mb: 4,
                  }}
                >
                 C. Real del Arco 2
                  <br />
                 Villa Satelite, Hermosillo, Son.
                </Typography>
              </Fade>
              <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                gap={1}
                mb={2}
              >
                <AccessTimeRounded
                  sx={{
                    fontSize: 20,
                    color: TITLE_COLOR,
                  }}
                />

                <Typography
                  className={BODY_TYPO}
                  sx={{
                    color: TITLE_COLOR,
                    letterSpacing: ".05em",
                  }}
                >
                  05:30 PM
                </Typography>
              </Box>

              <Fade triggerOnce direction="up">
                <Box
                  display="flex"
                  justifyContent="center"
                  alignItems="center"
                  gap={1}
                  mb={3}
                >
                  <Button
                    variant="contained"
                    href="https://maps.app.goo.gl/o1DFauwQ4khvZvhW8"
                    target="_blank"
                    rel="noopener noreferrer"
                    endIcon={<LocationOnOutlined sx={{ fontSize: 18 }} />}
                    sx={{
                      mt: 2,
                      px: 4,
                      py: 1.2,
                      borderRadius: "999px",

                      background:
                       BG_SECTION,

                      color: "#FAF6F0",

                      fontFamily: '"Instrument Sans", sans-serif',
                      fontSize: ".95rem",
                      fontWeight: 600,
                      textTransform: "none",
                      letterSpacing: ".02em",

                      boxShadow: "0 6px 16px rgba(191,103,52,.18)",

                      transition: ".25s ease",

                      "&:hover": {
                        background:
                          "linear-gradient(180deg, #C96D33 0%, #B35E2F 100%)",
                        transform: "translateY(-2px)",
                        boxShadow: "0 10px 24px rgba(191,103,52,.25)",
                      },

                      "& .MuiButton-endIcon": {
                        ml: 0.8,
                        "& svg": {
                          fontSize: 17,
                          color: "#FAF6F0",
                        },
                      },
                    }}
                  >
                    Ver ubicación
                  </Button>
                </Box>
              </Fade>
            </Container>
          </Box>
          <Box
            sx={{
              backgroundColor: BG_MAIN,
              paddingTop: 4,
              px: 3,
              paddingBottom: 1,
            }}
          >
            <Container maxWidth="sm">
              <Fade triggerOnce direction="up">
                <Typography
                  textAlign="center"
                  className={MAIN_TYPO}
                  sx={{
                    color: TITLE_COLOR,
                    fontSize: {
                      xs: "2.2rem",
                      md: "2.8rem",
                    },
                    mb: 1,
                  }}
                >
                 Civil y Recepción
                </Typography>
              </Fade>

              <Box
                sx={{
                  width: 55,
                  height: 1,
                  bgcolor: DECORATION,
                  mx: "auto",
                  mb: 5,
                }}
              />

              <Fade triggerOnce direction="up">
                <Box
                  component="img"
                  src={assetUrl("reception")}
                  sx={{
                    width: "100%",
                    maxWidth: 260,
                    display: "block",
                    mx: "auto",
                    mb: 5,
                  }}
                />
              </Fade>
              <Fade triggerOnce direction="up">
                <Typography
                  textAlign="center"
                  className={SECONDARY_TYPO}
                  sx={{
                    // fontWeight: 700,
                    color: TEXT_PRIMARY,
                    fontSize: "1.4rem",
                    mb: 1,
                  }}
                >
                  Villa Italia Eventos
                </Typography>

                <Typography
                  textAlign="center"
                  className={BODY_TYPO}
                  sx={{
                    // color: TEXT_PRIMARY,
                    // opacity: .75,
                    lineHeight: 1.8,
                    mb: 4,
                  }}
                >
                 Ignacio Grijalva y Jesús Arvizu
                  <br />
                  Hermosillo, Son.
                </Typography>
              </Fade>
              <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                gap={1}
                mb={2}
              >
                <AccessTimeRounded
                  sx={{
                    fontSize: 20,
                    color: TITLE_COLOR,
                  }}
                />

                <Typography
                  className={BODY_TYPO}
                  sx={{
                    color: TITLE_COLOR,
                    letterSpacing: ".05em",
                  }}
                >
                  07:00 PM
                </Typography>
              </Box>

              <Fade triggerOnce direction="up">
                <Box
                  display="flex"
                  justifyContent="center"
                  alignItems="center"
                  gap={1}
                  mb={3}
                >
                  <Button
                    variant="contained"
                    href="https://maps.app.goo.gl/ekj3quKRHLJdXJMM8"
                    target="_blank"
                    rel="noopener noreferrer"
                    endIcon={<LocationOnOutlined sx={{ fontSize: 18 }} />}
                    sx={{
                      mt: 2,
                      px: 4,
                      py: 1.2,
                      borderRadius: "999px",

                      background:
                       BG_SECTION,

                      color: "#FAF6F0",

                      fontFamily: '"Instrument Sans", sans-serif',
                      fontSize: ".95rem",
                      fontWeight: 600,
                      textTransform: "none",
                      letterSpacing: ".02em",

                      boxShadow: "0 6px 16px rgba(191,103,52,.18)",

                      transition: ".25s ease",

                      "&:hover": {
                        background:
                          "linear-gradient(180deg, #C96D33 0%, #B35E2F 100%)",
                        transform: "translateY(-2px)",
                        boxShadow: "0 10px 24px rgba(191,103,52,.25)",
                      },

                      "& .MuiButton-endIcon": {
                        ml: 0.8,
                        "& svg": {
                          fontSize: 17,
                          color: "#FAF6F0",
                        },
                      },
                    }}
                  >
                    Ver ubicación
                  </Button>
                </Box>
              </Fade>
            </Container>
          </Box>
          {/* SEPARADOR */}
         <Fade triggerOnce={true} direction="up">
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              component="img"
              src={assetUrl("ornament", 0)}
              sx={{
                height: "100px",
              }}
            />
          </Box>
        </Fade>
          <Fade triggerOnce direction="up">
            {/* CALENDARIO */}
            <Box>
              <Typography
                textAlign={"center"}
                className={`${SECONDARY_TYPO}`}
                sx={{
                  color: TEXT_PRIMARY,
                  fontSize: "1.2rem",
                  letterSpacing: ".04em",
                  mt: 2,
                  mb: 1,
                  fontStyle: "italic",
                }}
              >
                No queremos que te pierdas este día.
              </Typography>
              <Box display={"flex"} justifyContent={"center"} mt={2}>
                <CalendarButton
                  title="Boda de Aresly & José Ramón"
                  startDate="20270212T170000"
                  endDate="20270213T020000"
                  location="Santa Elena/Villa Italia"
                  // fileName="boda-valentina-sebastian"
                  buttonProps={calendarButtonProps}
                />
              </Box>
            </Box>
          </Fade>
        </div>
        <ImageMiddle
          bgPosition="30%"
          height="40vh"
          bgImage={assetUrl("mini-gallery", 0)}
          bgPositionY="20%"
        ></ImageMiddle>
          <Box
              component="section"
              sx={{
                backgroundColor: BG_SECTION,
                px: { xs: 3, sm: 4 },
                py: 7,
                overflow: "hidden",
              }}
            >
              {/* TÍTULO */}
              <Box
                sx={{
                  textAlign: "center",
                  mb: 5,
                }}
              >
                <Typography
                className={MAIN_TYPO}
                  sx={{
                    
                    fontSize: { xs: "2rem", sm: "3rem" },
                    fontWeight: 400,
                    lineHeight: 1,
                    color: BG_MAIN,
                  }}
                >
                  El Gran Día
                </Typography>
        
                <Typography
                 className={BODY_TYPO}
                  sx={{
                    mt: 1.5,
                    color: BG_MAIN,
                    lineHeight: 1.5,
                    
                  }}
                >
                  Acompáñanos en cada instante de esta celebración.
                </Typography>
              </Box>
        
              {/* TIMELINE */}
              <Box
                sx={{
                  width: "100%",
                  maxWidth: 430,
                  mx: "auto",
                }}
              >
                {timelineData.events?.map((event, index) => {
                  const isLast = index === (timelineData.events?.length ?? 0) - 1;
        
                  
        
                  const time = event.date ? dayjs(event.date).format("h:mm A") : "";
        
                  return (
                    <Fade triggerOnce={true} direction="up">
                    <Box
                      key={`${event.eventName}-${index}`}
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "72px 24px 1fr",
                        minHeight: isLast ? 80 : 105,
                      }}
                    >
                      {/* ICONO */}
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "flex-start",
                          pt: 0.5,
                        }}
                      >
                        {event.icon && (
                          <Box
                            component="img"
                            src={event.icon}
                            alt={event.eventName ?? ""}
                            sx={{
                              width: event.iconSize ?? "48px",
                              height: event.iconSize ?? "48px",
                              objectFit: "contain",
                            }}
                          />
                        )}
                      </Box>
        
                      {/* LÍNEA */}
                      <Box
                        sx={{
                          position: "relative",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <Box
                          sx={{
                            position: "absolute",
                            top: 0,
                            bottom: isLast ? "50%" : 0,
                            width: "1px",
                            backgroundColor: BORDER_COLOR,
                          }}
                        />
        
                        {/* PUNTO */}
                        <Box
                          sx={{
                            position: "relative",
                            zIndex: 2,
                            mt: 3,
                            width: 9,
                            height: 9,
                            borderRadius: "50%",
                            backgroundColor: BG_MAIN,
                            boxShadow: `0 0 0 5px ${SHADOW_COLOR}`,
                          }}
                        />
                      </Box>
        
                      {/* INFORMACIÓN */}
        
                      <Box
                        sx={{
                          pl: 1.5,
                          pb: 3.5,
                        }}
                      >
                        <Typography
                        className={SECONDARY_TYPO}
                          sx={{
                           
                            fontSize: {
                              xs: "25px",
                              sm: "28px",
                            },
                            lineHeight: 1,
                            color: BG_MAIN,
                          }}
                        >
                          {time}
                        </Typography>
        
                        <Typography
                            className={MAIN_TYPO}
                          sx={{
                            mt: 0.8,
                            fontSize: "24px",
                            lineHeight: 1.35,
                            color: BG_MAIN,
                          }}
                        >
                          {event.eventName}
                        </Typography>
                      </Box>
                      
                    </Box>
                    </Fade>
                    
                  );
                })}
              </Box>
            </Box>
       <ImageMiddle
          bgPosition="center"
          height="70vh"
          bgImage={assetUrl("middle-image", 1)}
          bgPositionY="30%"
        ></ImageMiddle>
        <Box
          sx={{
            background: BG_ACCENT,
            paddingTop: 6,
            paddingX: 2,
            paddingBottom: 6,
            position: "relative",
          }}
        >
          <Fade triggerOnce={true} direction="right">
           
            <Box
              component="img"
              src={assetUrl("ornament", 1)}
              sx={{
                position: "absolute",
                top: { xs: -50, sm: -120, md: -80 },
                right: { xs: -20, sm: -60, md: -50 },
                height: { xs: 220, md: 250 },
                // transform: "scale(-1,1)",
              }}
            />
          </Fade>
          {/* ---------- TITULO ---------- */}

          <Grid container spacing={4} justifyContent="center" p={2} bgcolor={BG_MAIN}>
            <Grid size={{ xs: 12, md: 12 }}>
              <Box
                sx={{
                  // border: `1px solid ${BORDER_COLOR}`,
                  //   borderRadius: 4,
                  p: 4,
                  textAlign: "center",
                  height: "100%",
                }}
              >
                <Grid size={{ xs: 12, md: 12 }}>
                  <Fade triggerOnce={true} direction="up">
                    <Typography
                      textAlign="center"
                      className={MAIN_TYPO}
                      sx={{
                        lineHeight: 1,
                        fontSize: "2.5rem",
                        color: TITLE_COLOR,
                      }}
                    >
                      Código de Vestimenta
                    </Typography>

                    <Typography
                      textAlign="center"
                       className={SECONDARY_TYPO}
                      sx={{
                       
                        textTransform: "uppercase",
                        // letterSpacing: ".35em",
                        color: TEXT_PRIMARY,
                        fontSize: "1.5rem",
                        mt: 2,
                        mb: 2,
                      }}
                    >
                      Formal
                    </Typography>
                  </Fade>
                </Grid>
                <Fade triggerOnce={true} direction="up">
                  <Box
                    component="img"
                    src={assetUrl("icon", 7)}
                    sx={{
                      height: { xs: "20vh", sm: "30vh", md: "50vh" },
                      maxHeight: 300,
                      mt: 3,
                      mb: 4,
                    }}
                  />
                </Fade>
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  gap={2}
                  py={2}
                >
                  <Box
                    sx={{
                      width: 55,
                      height: "1px",
                      bgcolor: DECORATION,
                      opacity: 0.45,
                    }}
                  />

                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      border: `1.5px solid ${DECORATION}`,
                      transform: "rotate(45deg)",
                    }}
                  />

                  <Box
                    sx={{
                      width: 55,
                      height: "1px",
                      bgcolor: DECORATION,
                      opacity: 0.45,
                    }}
                  />
                </Box>

                <Typography
                        
                        className={SECONDARY_TYPO}
                
                        sx={{
                          color:TEXT_PRIMARY,
                          
                          fontSize: "1rem",
                          fontWeight: 400,
                          lineHeight: 1.3,
                          mb: { xs: 4, md: 5 },
                        }}
                      >
                        Les agradecemos reservar los siguientes colores para los novios y su cortejo nupcial
                      </Typography>
                
                      <Stack
                        direction="row"
                        justifyContent="center"
                        alignItems="flex-start"
                        flexWrap="wrap"
                        gap={{ xs: 2, sm: 3 }}
                      >
                         <Stack
                            key={ "#fff"}
                            alignItems="center"
                            spacing={1.5}
                            
                          >
                            <Box
                              sx={{
                                width: 50,
                                height:50,
                                borderRadius: "50%",
                                bgcolor: "#fff",
                                flexShrink: 0,
                                border:"1px solid lightgrey"
                              }}
                            />
                
                            <Typography
                             className={BODY_TYPO}
                              sx={{
                                color: TEXT_PRIMARY,
                             
                                fontSize: { xs: 12, sm: 13 },
                                textAlign: "center",
                              }}
                            >
                              Blanco
                            </Typography>
                          </Stack>
                        {colores.map((color) => (
                          <Stack
                            key={color.hex}
                            alignItems="center"
                            spacing={1.5}
                            
                          >
                            <Box
                              sx={{
                                width: 50,
                                height:50,
                                borderRadius: "50%",
                                bgcolor: color.hex,
                                flexShrink: 0,
                              }}
                            />
                
                            <Typography
                             className={BODY_TYPO}
                              sx={{
                                color: TEXT_PRIMARY,
                             
                                fontSize: { xs: 12, sm: 13 },
                                textAlign: "center",
                              }}
                            >
                              {color.nombre}
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
               
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 12 }}></Grid>
          </Grid>
        </Box>
    <ImageMiddle
          bgPosition="30%"
          height="40vh"
          bgImage={assetUrl("mini-gallery", 1)}
          bgPositionY="20%"
        ></ImageMiddle>
        <Box bgcolor={BG_SECTION} px={3} py={2} position={"relative"}>
            <Box
              component="img"
              src={assetUrl("ornament", 3)}
              sx={{
                position: "absolute",
                top: { xs: -2, sm: -120, md: -80 },
                left: { xs: 10, sm: -60, md: -50 },
                height: { xs: 150, md: 250 },
                // transform: "rotate(150deg)",
                zIndex:2
              }}
            />
          <Grid container spacing={2} padding={1} paddingBottom={0}>
            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
              <Box display={"flex"} justifyContent={"center"} marginBottom={4}>
                <Paper
                  elevation={0}
                  sx={{
                    width: "100%",
                    maxWidth: 470,
                    bgcolor: "white",
                    // p: { xs: 2.5, sm: 4, md: 5 },
                    px:2.5,
                    paddingTop:6,
                    paddingBottom:5,
                    borderRadius: 0,
                    boxShadow: "0 18px 45px rgba(0,0,0,.08)",
                    position: "relative",
                    overflow: "hidden",
                    boxSizing: "border-box",
                  }}
                >
                  {/* Título */}
                  <Fade triggerOnce={true} direction="up">
                    <Typography
                      className={MAIN_TYPO}
                      sx={{
                        color: giftListData.textColor,
                        textAlign: "center",
                        mt:3,
                        
                        mb: 2,

                        fontSize: "2.5rem",
                      }}
                    >
                      {giftListData.title}
                    </Typography>

                    <Box
                      display="flex"
                      flexDirection="column"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Box
                        component="img"
                        src={assetUrl("icon", 6)}
                        sx={{
                          height: "100px",
                        }}
                      />
                    </Box>
                  </Fade>

                  {/* Segunda frase */}
                  <Fade triggerOnce={true} direction="up">
                    <Typography
                      className={BODY_TYPO}
                      sx={{
                        fontSize: "1rem",
                        color: giftListData.textColor,
                        textAlign: "center",
                        lineHeight: 1.9,
                        mb: 5,
                        mt: 5,
                      }}
                    >
                      Para quienes deseen obsequiarnos un presente, contaremos
                      con un buzón de sobres el día del evento <br></br>O bien,
                      puedes hacer una transferencia a nuestra cuenta bancaria
                    </Typography>

                    {/* Tarjeta bancaria */}

                    {giftListData.bankDetails?.map((bank, index) => (
                      <Paper
                        key={index}
                        elevation={0}
                        sx={{
                          bgcolor: bank.bgColor,
                          borderRadius: "0",
                          p: { xs: 2.5, sm: 4 },
                          width: "100%",
                          maxWidth: "100%",
                          boxSizing: "border-box",
                          border: "1.5px solid rgba(190,170,130,.45)",
                          boxShadow: "0 10px 25px rgba(0,0,0,.05)",
                          mt: 2,
                        }}
                      >
                        <Stack
                          spacing={2}
                          alignItems="center"
                          sx={{ width: "100%", minWidth: 0 }}
                        >
                          <Box
                            component="img"
                            src={assetUrl("icon", 5)}
                            sx={{
                              height: 40,
                            }}
                          />

                          <Typography
                            className={BODY_TYPO}
                            sx={{
                              letterSpacing: ".18em",
                              fontSize: "1rem",
                              color: TEXT_PRIMARY,
                            }}
                          >
                            {bank.numbers[0].numberType}
                          </Typography>

                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: 0.25,
                              width: "100%",
                              maxWidth: "100%",
                              minWidth: 0,
                            }}
                          >
                            <Typography
                              className={BODY_TYPO}
                              sx={{
                                fontSize: {
                                  xs: "clamp(0.78rem, 3.5vw, 1.25rem)",
                                  sm: "1.65rem",
                                  md: "1.9rem",
                                },
                                letterSpacing: { xs: "0.01em", sm: "0.04em" },
                                whiteSpace: "nowrap",
                                color: TEXT_PRIMARY,
                                textAlign: "center",
                                lineHeight: 1.1,
                                minWidth: 0,
                              }}
                            >
                              {bank.numbers[0].number}
                            </Typography>
                            <IconButton
                              size="small"
                              aria-label="Copiar número de tarjeta"
                              onClick={() => {
                                navigator.clipboard.writeText(
                                  bank.numbers[0].number.trim(),
                                );
                                showSnackbar("Número copiado", "success");
                              }}
                              sx={{ flexShrink: 0, p: { xs: 0.35, sm: 0.75 } }}
                            >
                              <ContentCopyIcon
                                sx={{
                                  color: TEXT_PRIMARY,
                                  fontSize: { xs: "1rem", sm: "1.35rem" },
                                }}
                              />
                            </IconButton>
                          </Box>

                          <Typography
                            className={BODY_TYPO}
                            sx={{
                              fontSize: "1rem",
                              color: TEXT_PRIMARY,
                              opacity: 0.85,
                              textAlign: "center",
                            }}
                          >
                            {bank.name}
                          </Typography>
                        </Stack>
                      </Paper>
                    ))}
                  </Fade>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Box>
            <ImageMiddle
          bgPosition="center"
          height="50vh"
          bgImage={assetUrl("middle-image", 2)}
          bgPositionY="25%"
        ></ImageMiddle>
        <Box
          display="flex"
          justifyContent="center"
          sx={{
            my: 8,
          }}
        >
          <Box
            sx={{
              width: {
                xs: "90vw",
                sm: "90vw",
                md: "400px",
                l: "400px",
              },
              background: BG_ACCENT,
              borderRadius: "180px 180px 0 0",
              px: 4,
              py: 6,
              textAlign: "center",
              boxShadow: `0px 18px 40px ${SHADOW_COLOR}`,
            }}
          >
            <Fade triggerOnce={true} direction="up">
              <Typography
                className={BODY_TYPO}
                sx={{
                  color: "#FFF",
                  letterSpacing: ".28em",
                  fontSize: ".9rem",
                  textTransform: "uppercase",
                  lineHeight: 1.8,
                }}
              >
                Hemos
                <br />
                Reservado
              </Typography>

              <Typography
                className={SECONDARY_TYPO}
                sx={{
                  color: "#FFF",
                  fontSize: {
                    xs: "6rem",
                    md: "7rem",
                  },
                  lineHeight: 1,
                  my: 2,
                }}
              >
                {guest ? guest.totalAssigned : invitedGuests}
              </Typography>
            </Fade>
            <Fade triggerOnce={true} direction="up">
              <Typography
                className={BODY_TYPO}
                sx={{
                  color: "#FFF",
                  letterSpacing: ".28em",
                  fontSize: ".9rem",
                  textTransform: "uppercase",
                  lineHeight: 1.8,
                }}
              >
                Lugares para ti
              </Typography>
            </Fade>
            <Fade triggerOnce={true} direction="up">
              <Typography
                className={SECONDARY_TYPO}
                sx={{
                  color: "#FFF",
                  // letterSpacing: ".18em",
                  fontSize: "1.5rem",
                  textTransform: "uppercase",
                  lineHeight: 1.5,
                  mt: 2,
                }}
              >
                Confirma tu asistencia
              </Typography>
            </Fade>
            <RSVPForm
              padding={1}
              guest={guest || undefined}
              dateLine={RSVP_DATE_LINE}
              textColor={"white"}
              colorButton={"white"}
              bgColor={BG_ACCENT}
              mainTypo={SECONDARY_TYPO}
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
              hidePhoneNumberInput={true}
            ></RSVPForm>
          </Box>
        </Box>
        <Fade triggerOnce={true} direction="up">
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              component="img"
              src={assetUrl("ornament", 0)}
              sx={{
                height: "120px",
              }}
            />
          </Box>
        </Fade>
        <Box
          sx={{
            py: { xs: 2, md: 4 },
            px: 3,
            backgroundColor: BG_MAIN,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              border: `1px solid ${BORDER_COLOR}`,
              //   borderRadius: 4,
              p: 4,
              textAlign: "center",
              height: "100%",
            }}
          >
            <Fade triggerOnce={true} direction="up">
              <Typography
                className={BODY_TYPO}
                sx={{
                  color: TEXT_PRIMARY,
                  fontSize: {
                    xs: ".95rem",
                    md: "1.1rem",
                  },
                  lineHeight: 2.2,
                  opacity: 0.95,
                }}
              >
                Adoramos a los pequeños,<br></br>
                sin embargo esta celebración está destinada<br></br>
                exclusivamente para adultos.<br></br>
                ¡Agradecemos su comprensión!
              </Typography>
              <Typography
                className={SECONDARY_TYPO}
                sx={{
                  fontSize: {
                    xs: "2rem",
                    md: "2.5rem",
                  },
                  letterSpacing: ".1em",
                  mb: 2,
                  mt: 3,
                  color: TITLE_COLOR,
                }}
              >
                NO NIÑOS
              </Typography>
            </Fade>
           
            <Fade triggerOnce={true} direction="up">
              <Typography
                className={MAIN_TYPO}
                sx={{
                  fontSize: "2.5rem",
                  color: TITLE_COLOR,
                  // color: "#fff",
                }}
              >
                Gracias
              </Typography>
            </Fade>
          </Box>
        </Box>
{/* <AlbumEntry mediaKey={MEDIA_KEY} config={albumSection} /> */}

        <div style={{ padding: "10px 10px" }}>
          <div style={{ height: 50 }}></div>
          <Gallery photos={galleryImages}></Gallery>
        </div>
        
        <FooterInvites bgColor={"white"} color={TEXT_PRIMARY}></FooterInvites>
      </Box>
    </div>
  );
};
export default WeddingAreslyJoseRamon;
