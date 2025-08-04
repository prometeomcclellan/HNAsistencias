import * as $ from 'jquery';
export const Client = [
    {
        id: '00',
        videoUrl: '../../../assets/videos/roadView.mp4',
        profilePicture: '../../../assets/images/user_profile/omarukun.jpg',
        postLikes: '427.9K',
        isLike: false,
        name: 'Omar McClellan',
        clientTikTok: "https://www.tiktok.com/@omarmcclellan",
        clientFollowers: 300000,
        clientFollowing: 18000,
        clientLocation: "tegucigalpa",
        clientCaption: "Desarrollador Profesional",
        clientLatitude: 0,
        clientlongitude: 0,
        clientPhoneNumber:'+50498051583',
        clientEmail:'omar.mcclellan@gmail.com',
        clientPassword: 'kikiriki'
    },{
        id: '0',
        videoUrl: '../../../assets/videos/espressoSpot.mp4',
        profilePicture: '../../../assets/images/negociostegus/espresso.jpg',
        postLikes: '427.9K',
        isLike: false,
        name: 'espresso',
        clientTikTok: "https://www.tiktok.com/@espressoamericanohn",
        clientFollowers: 300000,
        clientFollowing: 18000,
        clientLocation: "Mall Cascadas",
        clientCaption: "La pasión del café",
        clientLatitude: 0,
        clientlongitude: 0,
        clientPhoneNumber:'+50498989999',
        clientEmail:'a@b.com',
        clientPassword: ''
    },

    {
        id: '1',
        videoUrl: '../../../assets/videos/roadView.mp4',
        profilePicture: '../../../assets/images/negociostegus/lafinca.jpg',
        postLikes: '900.9K',
        isLike: true,
        name: 'lafinca',
        clientTikTok: "https://www.tiktok.com/@lafincahn",
        clientFollowers: 150000,
        clientFollowing: 9000,
        clientLocation: "Santa Rosa De Copan",
        clientCaption: "La pasión del café",
        clientLatitude: 0,
        clientlongitude: 0,
        clientPhoneNumber:'+50498989999',
        clientEmail:'a@b.com',
        clientPassword: ''
    },

    {
        id: '2',
        videoUrl: '../../../assets/videos/Ciudad/Tegucigalpa-HN/tegucigalpaPromo.mp4',
        profilePicture: '../../../assets/images/cities/tegus.jpg',
        postLikes: '750K',
        isLike: false,
        name: 'Tegucigalpa',
        clientTikTok: "https://www.tiktok.com/@tegucigalpa",
        clientFollowers: 6000000,
        clientFollowing: 10,
        clientLocation: "Honduras",
        clientCaption: "La pasión del café",
        clientLatitude: 0,
        clientlongitude: 0,
        clientPhoneNumber:'+50498989999',
        clientEmail:'a@b.com',
        clientPassword: ''
    },

    {
        id: '3',
        videoUrl: '../../../assets/videos/Ciudad/Tegucigalpa-HN/tegucigalpaPromo.mp4',
        profilePicture: '../../../assets/images/user_profile/user_1',
        postLikes: '750K',
        isLike: false,
        name: 'José Ramirez',
        clientTikTok: "https://www.tiktok.com/@tegucigalpa",
        clientFollowers: 6000000,
        clientFollowing: 10,
        clientLocation: "Honduras",
        clientCaption: "La pasión del café",
        clientLatitude: 0,
        clientlongitude: 0,
        clientPhoneNumber:'+50498989999',
        clientEmail:'a@b.com',
        clientPassword: ''
    },

    {
        id: '4',
        videoUrl: '../../../assets/videos/Ciudad/Tegucigalpa-HN/tegucigalpaPromo.mp4',
        profilePicture: '../../../assets/images/user_profile/user_2',
        postLikes: '750K',
        isLike: false,
        name: 'Ronald Clayton',
        clientTikTok: "https://www.tiktok.com/@tegucigalpa",
        clientFollowers: 6000000,
        clientFollowing: 10,
        clientLocation: "Honduras",
        clientCaption: "La pasión del café",
        clientLatitude: 0,
        clientlongitude: 0,
        clientPhoneNumber:'+50498989999',
        clientEmail:'a@b.com',
        clientPassword: ''
    },

    {
        id: '5',
        videoUrl: '../../../assets/videos/Ciudad/Tegucigalpa-HN/tegucigalpaPromo.mp4',
        profilePicture: '../../../assets/images/user_profile/user_3',
        postLikes: '750K',
        isLike: false,
        name: 'July Adagio',
        clientTikTok: "https://www.tiktok.com/@tegucigalpa",
        clientFollowers: 6000000,
        clientFollowing: 10,
        clientLocation: "Honduras",
        clientCaption: "La pasión del café",
        clientLatitude: 0,
        clientlongitude: 0,
        clientPhoneNumber:'+50498989999',
        clientEmail:'a@b.com',
        clientPassword: ''
    },

    {
        id: '6',
        videoUrl: '../../../assets/videos/Ciudad/Tegucigalpa-HN/tegucigalpaPromo.mp4',
        profilePicture: '../../../assets/images/user_profile/user_4',
        postLikes: '750K',
        isLike: false,
        name: 'Reina Rodriguez',
        clientTikTok: "https://www.tiktok.com/@tegucigalpa",
        clientFollowers: 6000000,
        clientFollowing: 10,
        clientLocation: "Honduras",
        clientCaption: "La pasión del café",
        clientLatitude: 0,
        clientlongitude: 0,
        clientPhoneNumber:'+50498989999',
        clientEmail:'a@b.com',
        clientPassword: ''
    }
]

export const profileSettings = [
    {header: 'Cuenta Privada', content: 'Unicamente tus seguidores verán tus publicaciones.', toggleTag: 'privacySwitch', toggleOption: false},
    {header: 'Todos pueden mensajearme', content: 'Si activas esta opción, todos pueden mensajearte. Si la desactivas, unicamente tus seguidores podrán mensajearte.', toggleTag: 'messageSwitch', toggleOption: true}
]
/*
export const GClient = [
    {
        id: parseInt(Client[Client.length].id),
        videoUrl: '../../../assets/videos/Ciudad/Tegucigalpa-HN/tegucigalpaPromo.mp4',
        profilePicture: '../../../assets/images/cities/tegus.jpg',
        postLikes: '750K',
        isLike: false,
        postComments: '300K',
        postUserName: 'Tegucigalpa',
        postDescription: 'Ciudad Capital de Honduras #ciudad',
        postSongName: 'Que horas son?',
        postSongImage: '../../../assets/images/worldIcon.png',
        isPlay: true,
        clientTikTok: "",
        clientFollowers: 0,
        clientFollowing: 0,
        clientLocation: "",
        clientLatitude: 0,
        clientlongitude: 0
    }
]
*/
