'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">help_ajustadores documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AdeudaPageModule.html" data-type="entity-link" >AdeudaPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-AdeudaPageModule-31071b06d9fd92d72ea29df1f2dcb000ca0949bb0c91097f7dd72e44505724d9409ce20aba182c767c4411f93cd34337f1e56ac7508337a411cb2e663985408c"' : 'data-bs-target="#xs-components-links-module-AdeudaPageModule-31071b06d9fd92d72ea29df1f2dcb000ca0949bb0c91097f7dd72e44505724d9409ce20aba182c767c4411f93cd34337f1e56ac7508337a411cb2e663985408c"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-AdeudaPageModule-31071b06d9fd92d72ea29df1f2dcb000ca0949bb0c91097f7dd72e44505724d9409ce20aba182c767c4411f93cd34337f1e56ac7508337a411cb2e663985408c"' :
                                            'id="xs-components-links-module-AdeudaPageModule-31071b06d9fd92d72ea29df1f2dcb000ca0949bb0c91097f7dd72e44505724d9409ce20aba182c767c4411f93cd34337f1e56ac7508337a411cb2e663985408c"' }>
                                            <li class="link">
                                                <a href="components/AdeudaPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AdeudaPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/AdeudaPageRoutingModule.html" data-type="entity-link" >AdeudaPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/AjustadorhnPageModule.html" data-type="entity-link" >AjustadorhnPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-AjustadorhnPageModule-a12305170360ec52a210e8b2fc2f00e08d39ffba4f14626abfa21b7c1d565a53358aa9f5799dee64ffe051379ca9e22ef4da0d131bbdd6acf9e434924337a1e9"' : 'data-bs-target="#xs-components-links-module-AjustadorhnPageModule-a12305170360ec52a210e8b2fc2f00e08d39ffba4f14626abfa21b7c1d565a53358aa9f5799dee64ffe051379ca9e22ef4da0d131bbdd6acf9e434924337a1e9"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-AjustadorhnPageModule-a12305170360ec52a210e8b2fc2f00e08d39ffba4f14626abfa21b7c1d565a53358aa9f5799dee64ffe051379ca9e22ef4da0d131bbdd6acf9e434924337a1e9"' :
                                            'id="xs-components-links-module-AjustadorhnPageModule-a12305170360ec52a210e8b2fc2f00e08d39ffba4f14626abfa21b7c1d565a53358aa9f5799dee64ffe051379ca9e22ef4da0d131bbdd6acf9e434924337a1e9"' }>
                                            <li class="link">
                                                <a href="components/AjustadorhnPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AjustadorhnPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/AjustadorhnPageRoutingModule.html" data-type="entity-link" >AjustadorhnPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-AppModule-e0a5183c068e82709843b69205e23b6f4f00e81d851e3959cad2cb00e52ee6792dcb5bcb869731d23c8f3749295e7cbc7edc9461a3beaa23a022f2b015ccd783"' : 'data-bs-target="#xs-components-links-module-AppModule-e0a5183c068e82709843b69205e23b6f4f00e81d851e3959cad2cb00e52ee6792dcb5bcb869731d23c8f3749295e7cbc7edc9461a3beaa23a022f2b015ccd783"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-AppModule-e0a5183c068e82709843b69205e23b6f4f00e81d851e3959cad2cb00e52ee6792dcb5bcb869731d23c8f3749295e7cbc7edc9461a3beaa23a022f2b015ccd783"' :
                                            'id="xs-components-links-module-AppModule-e0a5183c068e82709843b69205e23b6f4f00e81d851e3959cad2cb00e52ee6792dcb5bcb869731d23c8f3749295e7cbc7edc9461a3beaa23a022f2b015ccd783"' }>
                                            <li class="link">
                                                <a href="components/AppComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/AppRoutingModule.html" data-type="entity-link" >AppRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/BeneficiarioPageModule.html" data-type="entity-link" >BeneficiarioPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-BeneficiarioPageModule-f05e63caa4266fc2b794e8d0bdc33a7872a6ac624cac55fce38646e17d72e5368861c8e0f32d8d90b88168558065245fac8a36c2b298ea8f843802829be29b11"' : 'data-bs-target="#xs-components-links-module-BeneficiarioPageModule-f05e63caa4266fc2b794e8d0bdc33a7872a6ac624cac55fce38646e17d72e5368861c8e0f32d8d90b88168558065245fac8a36c2b298ea8f843802829be29b11"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-BeneficiarioPageModule-f05e63caa4266fc2b794e8d0bdc33a7872a6ac624cac55fce38646e17d72e5368861c8e0f32d8d90b88168558065245fac8a36c2b298ea8f843802829be29b11"' :
                                            'id="xs-components-links-module-BeneficiarioPageModule-f05e63caa4266fc2b794e8d0bdc33a7872a6ac624cac55fce38646e17d72e5368861c8e0f32d8d90b88168558065245fac8a36c2b298ea8f843802829be29b11"' }>
                                            <li class="link">
                                                <a href="components/BeneficiarioPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BeneficiarioPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/BeneficiarioPageRoutingModule.html" data-type="entity-link" >BeneficiarioPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/ClientehnPageModule.html" data-type="entity-link" >ClientehnPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-ClientehnPageModule-0e4da9a304cf59b97cb4558069cc4f7010338a9567b6c524eb3ec8a747ce492a36eae6eeff64a6204c04edca15c53f6dbec2efb570d484ce48567f497456583c"' : 'data-bs-target="#xs-components-links-module-ClientehnPageModule-0e4da9a304cf59b97cb4558069cc4f7010338a9567b6c524eb3ec8a747ce492a36eae6eeff64a6204c04edca15c53f6dbec2efb570d484ce48567f497456583c"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-ClientehnPageModule-0e4da9a304cf59b97cb4558069cc4f7010338a9567b6c524eb3ec8a747ce492a36eae6eeff64a6204c04edca15c53f6dbec2efb570d484ce48567f497456583c"' :
                                            'id="xs-components-links-module-ClientehnPageModule-0e4da9a304cf59b97cb4558069cc4f7010338a9567b6c524eb3ec8a747ce492a36eae6eeff64a6204c04edca15c53f6dbec2efb570d484ce48567f497456583c"' }>
                                            <li class="link">
                                                <a href="components/ClientehnPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ClientehnPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/ClientehnPageRoutingModule.html" data-type="entity-link" >ClientehnPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/CulpablePageModule.html" data-type="entity-link" >CulpablePageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-CulpablePageModule-6fabed420f04f39ac788b6ed71f4f73c0d1e70f9356b3dadbc3d7d648027104cca458b92c8aebbb2ce5c6b4f72ae7eb73ebd34b6aed996d3554cca78793fd20b"' : 'data-bs-target="#xs-components-links-module-CulpablePageModule-6fabed420f04f39ac788b6ed71f4f73c0d1e70f9356b3dadbc3d7d648027104cca458b92c8aebbb2ce5c6b4f72ae7eb73ebd34b6aed996d3554cca78793fd20b"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-CulpablePageModule-6fabed420f04f39ac788b6ed71f4f73c0d1e70f9356b3dadbc3d7d648027104cca458b92c8aebbb2ce5c6b4f72ae7eb73ebd34b6aed996d3554cca78793fd20b"' :
                                            'id="xs-components-links-module-CulpablePageModule-6fabed420f04f39ac788b6ed71f4f73c0d1e70f9356b3dadbc3d7d648027104cca458b92c8aebbb2ce5c6b4f72ae7eb73ebd34b6aed996d3554cca78793fd20b"' }>
                                            <li class="link">
                                                <a href="components/CulpablePage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CulpablePage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/CulpablePageRoutingModule.html" data-type="entity-link" >CulpablePageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/DeclaracionPageModule.html" data-type="entity-link" >DeclaracionPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-DeclaracionPageModule-82c5752f4515778198b0468966ba0581e3593f7076096f7831b3b5061931d0631d8b2a25c4a1edaa999a924ae1c66355906e52682036b20af96cb48b4c0bcdd4"' : 'data-bs-target="#xs-components-links-module-DeclaracionPageModule-82c5752f4515778198b0468966ba0581e3593f7076096f7831b3b5061931d0631d8b2a25c4a1edaa999a924ae1c66355906e52682036b20af96cb48b4c0bcdd4"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-DeclaracionPageModule-82c5752f4515778198b0468966ba0581e3593f7076096f7831b3b5061931d0631d8b2a25c4a1edaa999a924ae1c66355906e52682036b20af96cb48b4c0bcdd4"' :
                                            'id="xs-components-links-module-DeclaracionPageModule-82c5752f4515778198b0468966ba0581e3593f7076096f7831b3b5061931d0631d8b2a25c4a1edaa999a924ae1c66355906e52682036b20af96cb48b4c0bcdd4"' }>
                                            <li class="link">
                                                <a href="components/DeclaracionPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DeclaracionPage</a>
                                            </li>
                                        </ul>
                                    </li>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#pipes-links-module-DeclaracionPageModule-82c5752f4515778198b0468966ba0581e3593f7076096f7831b3b5061931d0631d8b2a25c4a1edaa999a924ae1c66355906e52682036b20af96cb48b4c0bcdd4"' : 'data-bs-target="#xs-pipes-links-module-DeclaracionPageModule-82c5752f4515778198b0468966ba0581e3593f7076096f7831b3b5061931d0631d8b2a25c4a1edaa999a924ae1c66355906e52682036b20af96cb48b4c0bcdd4"' }>
                                            <span class="icon ion-md-add"></span>
                                            <span>Pipes</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="pipes-links-module-DeclaracionPageModule-82c5752f4515778198b0468966ba0581e3593f7076096f7831b3b5061931d0631d8b2a25c4a1edaa999a924ae1c66355906e52682036b20af96cb48b4c0bcdd4"' :
                                            'id="xs-pipes-links-module-DeclaracionPageModule-82c5752f4515778198b0468966ba0581e3593f7076096f7831b3b5061931d0631d8b2a25c4a1edaa999a924ae1c66355906e52682036b20af96cb48b4c0bcdd4"' }>
                                            <li class="link">
                                                <a href="pipes/FilterPipe.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FilterPipe</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/DeclaracionPageRoutingModule.html" data-type="entity-link" >DeclaracionPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/EsignaturePageModule.html" data-type="entity-link" >EsignaturePageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-EsignaturePageModule-466451fca435c14c2ff5e928619c51b1b9c52b7282eedbbd36be75481bbcb8e90aaa6c807e8d7f3fba3ad2218a3c95f0c4279413ef47a8d949673754f80edf7d"' : 'data-bs-target="#xs-components-links-module-EsignaturePageModule-466451fca435c14c2ff5e928619c51b1b9c52b7282eedbbd36be75481bbcb8e90aaa6c807e8d7f3fba3ad2218a3c95f0c4279413ef47a8d949673754f80edf7d"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-EsignaturePageModule-466451fca435c14c2ff5e928619c51b1b9c52b7282eedbbd36be75481bbcb8e90aaa6c807e8d7f3fba3ad2218a3c95f0c4279413ef47a8d949673754f80edf7d"' :
                                            'id="xs-components-links-module-EsignaturePageModule-466451fca435c14c2ff5e928619c51b1b9c52b7282eedbbd36be75481bbcb8e90aaa6c807e8d7f3fba3ad2218a3c95f0c4279413ef47a8d949673754f80edf7d"' }>
                                            <li class="link">
                                                <a href="components/EsignaturePage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EsignaturePage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/EsignaturePageRoutingModule.html" data-type="entity-link" >EsignaturePageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/ExpedientePageModule.html" data-type="entity-link" >ExpedientePageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-ExpedientePageModule-b51a64ad08d6e6cf0d182f7cfe565618055cdf146e4ce371117cb4da92eb418e75745d3036c3fcddb904bc35601b6a19756386705bdd2d3dd63203e3ec945877"' : 'data-bs-target="#xs-components-links-module-ExpedientePageModule-b51a64ad08d6e6cf0d182f7cfe565618055cdf146e4ce371117cb4da92eb418e75745d3036c3fcddb904bc35601b6a19756386705bdd2d3dd63203e3ec945877"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-ExpedientePageModule-b51a64ad08d6e6cf0d182f7cfe565618055cdf146e4ce371117cb4da92eb418e75745d3036c3fcddb904bc35601b6a19756386705bdd2d3dd63203e3ec945877"' :
                                            'id="xs-components-links-module-ExpedientePageModule-b51a64ad08d6e6cf0d182f7cfe565618055cdf146e4ce371117cb4da92eb418e75745d3036c3fcddb904bc35601b6a19756386705bdd2d3dd63203e3ec945877"' }>
                                            <li class="link">
                                                <a href="components/ExpedientePage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ExpedientePage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/ExpedientePageRoutingModule.html" data-type="entity-link" >ExpedientePageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/ExploreContainerComponentModule.html" data-type="entity-link" >ExploreContainerComponentModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-ExploreContainerComponentModule-f6ea2f3a37a409e782e878132417e160cf77fa0ec810d2e5cc3642af37918fb50562eba3a5194cf88483d3cbd97cd30c37d5f4767ebce2bf4dbbd50f06e2def3"' : 'data-bs-target="#xs-components-links-module-ExploreContainerComponentModule-f6ea2f3a37a409e782e878132417e160cf77fa0ec810d2e5cc3642af37918fb50562eba3a5194cf88483d3cbd97cd30c37d5f4767ebce2bf4dbbd50f06e2def3"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-ExploreContainerComponentModule-f6ea2f3a37a409e782e878132417e160cf77fa0ec810d2e5cc3642af37918fb50562eba3a5194cf88483d3cbd97cd30c37d5f4767ebce2bf4dbbd50f06e2def3"' :
                                            'id="xs-components-links-module-ExploreContainerComponentModule-f6ea2f3a37a409e782e878132417e160cf77fa0ec810d2e5cc3642af37918fb50562eba3a5194cf88483d3cbd97cd30c37d5f4767ebce2bf4dbbd50f06e2def3"' }>
                                            <li class="link">
                                                <a href="components/ExploreContainerComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ExploreContainerComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/FiniquitoPageModule.html" data-type="entity-link" >FiniquitoPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-FiniquitoPageModule-8a5433bfdb5964e2f27934e4ce481ce1d341736843ed84d5fe5af2857b05cbf6cf4b937e330a64105e490a482b9801c90d85614de679070be905d394b694f53e"' : 'data-bs-target="#xs-components-links-module-FiniquitoPageModule-8a5433bfdb5964e2f27934e4ce481ce1d341736843ed84d5fe5af2857b05cbf6cf4b937e330a64105e490a482b9801c90d85614de679070be905d394b694f53e"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-FiniquitoPageModule-8a5433bfdb5964e2f27934e4ce481ce1d341736843ed84d5fe5af2857b05cbf6cf4b937e330a64105e490a482b9801c90d85614de679070be905d394b694f53e"' :
                                            'id="xs-components-links-module-FiniquitoPageModule-8a5433bfdb5964e2f27934e4ce481ce1d341736843ed84d5fe5af2857b05cbf6cf4b937e330a64105e490a482b9801c90d85614de679070be905d394b694f53e"' }>
                                            <li class="link">
                                                <a href="components/FiniquitoPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FiniquitoPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/FiniquitoPageRoutingModule.html" data-type="entity-link" >FiniquitoPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/FormularioPageModule.html" data-type="entity-link" >FormularioPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-FormularioPageModule-4f5428df9f987a511f4d90d65dba7573eac3ad378ed74ae7d880c84837af23f5ff6ded4d8f4c6bcd7d80ef8655095d525e7140186cef5b9bd85e34ff104d3c6e"' : 'data-bs-target="#xs-components-links-module-FormularioPageModule-4f5428df9f987a511f4d90d65dba7573eac3ad378ed74ae7d880c84837af23f5ff6ded4d8f4c6bcd7d80ef8655095d525e7140186cef5b9bd85e34ff104d3c6e"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-FormularioPageModule-4f5428df9f987a511f4d90d65dba7573eac3ad378ed74ae7d880c84837af23f5ff6ded4d8f4c6bcd7d80ef8655095d525e7140186cef5b9bd85e34ff104d3c6e"' :
                                            'id="xs-components-links-module-FormularioPageModule-4f5428df9f987a511f4d90d65dba7573eac3ad378ed74ae7d880c84837af23f5ff6ded4d8f4c6bcd7d80ef8655095d525e7140186cef5b9bd85e34ff104d3c6e"' }>
                                            <li class="link">
                                                <a href="components/FormularioPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FormularioPage</a>
                                            </li>
                                        </ul>
                                    </li>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#pipes-links-module-FormularioPageModule-4f5428df9f987a511f4d90d65dba7573eac3ad378ed74ae7d880c84837af23f5ff6ded4d8f4c6bcd7d80ef8655095d525e7140186cef5b9bd85e34ff104d3c6e"' : 'data-bs-target="#xs-pipes-links-module-FormularioPageModule-4f5428df9f987a511f4d90d65dba7573eac3ad378ed74ae7d880c84837af23f5ff6ded4d8f4c6bcd7d80ef8655095d525e7140186cef5b9bd85e34ff104d3c6e"' }>
                                            <span class="icon ion-md-add"></span>
                                            <span>Pipes</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="pipes-links-module-FormularioPageModule-4f5428df9f987a511f4d90d65dba7573eac3ad378ed74ae7d880c84837af23f5ff6ded4d8f4c6bcd7d80ef8655095d525e7140186cef5b9bd85e34ff104d3c6e"' :
                                            'id="xs-pipes-links-module-FormularioPageModule-4f5428df9f987a511f4d90d65dba7573eac3ad378ed74ae7d880c84837af23f5ff6ded4d8f4c6bcd7d80ef8655095d525e7140186cef5b9bd85e34ff104d3c6e"' }>
                                            <li class="link">
                                                <a href="pipes/FilterPipe.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FilterPipe</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/FormularioPageRoutingModule.html" data-type="entity-link" >FormularioPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/FotografiasPageModule.html" data-type="entity-link" >FotografiasPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-FotografiasPageModule-3f61fd4fc201c1639723c761a968adfa2a3b4513bff17ce2066ef471f08353c2175ec9c6792d528d08ad3febb15a79430c4b4bba252b680b51d08ec75db893a9"' : 'data-bs-target="#xs-components-links-module-FotografiasPageModule-3f61fd4fc201c1639723c761a968adfa2a3b4513bff17ce2066ef471f08353c2175ec9c6792d528d08ad3febb15a79430c4b4bba252b680b51d08ec75db893a9"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-FotografiasPageModule-3f61fd4fc201c1639723c761a968adfa2a3b4513bff17ce2066ef471f08353c2175ec9c6792d528d08ad3febb15a79430c4b4bba252b680b51d08ec75db893a9"' :
                                            'id="xs-components-links-module-FotografiasPageModule-3f61fd4fc201c1639723c761a968adfa2a3b4513bff17ce2066ef471f08353c2175ec9c6792d528d08ad3febb15a79430c4b4bba252b680b51d08ec75db893a9"' }>
                                            <li class="link">
                                                <a href="components/FotografiasPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FotografiasPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/FotografiasPageRoutingModule.html" data-type="entity-link" >FotografiasPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/FotoReportePageModule.html" data-type="entity-link" >FotoReportePageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-FotoReportePageModule-a74daa62a0afc5adb33f1aab29ac3a7fa33864b5b784ed21556333e82ae4f5c04d00fc3b8605c49a64023278efc5cc6993240cfb737fa20b17cf56359960d4c7"' : 'data-bs-target="#xs-components-links-module-FotoReportePageModule-a74daa62a0afc5adb33f1aab29ac3a7fa33864b5b784ed21556333e82ae4f5c04d00fc3b8605c49a64023278efc5cc6993240cfb737fa20b17cf56359960d4c7"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-FotoReportePageModule-a74daa62a0afc5adb33f1aab29ac3a7fa33864b5b784ed21556333e82ae4f5c04d00fc3b8605c49a64023278efc5cc6993240cfb737fa20b17cf56359960d4c7"' :
                                            'id="xs-components-links-module-FotoReportePageModule-a74daa62a0afc5adb33f1aab29ac3a7fa33864b5b784ed21556333e82ae4f5c04d00fc3b8605c49a64023278efc5cc6993240cfb737fa20b17cf56359960d4c7"' }>
                                            <li class="link">
                                                <a href="components/FotoReportePage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FotoReportePage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/FotoReportePageRoutingModule.html" data-type="entity-link" >FotoReportePageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/FotoshnPageModule.html" data-type="entity-link" >FotoshnPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-FotoshnPageModule-b0ac445e6ac10045ccb4726825638d7402c43737992991369b22cfb94523c3fb295cf320855551b17860b7d7a61912231f1301150074c73fbd57cd06cf5c5064"' : 'data-bs-target="#xs-components-links-module-FotoshnPageModule-b0ac445e6ac10045ccb4726825638d7402c43737992991369b22cfb94523c3fb295cf320855551b17860b7d7a61912231f1301150074c73fbd57cd06cf5c5064"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-FotoshnPageModule-b0ac445e6ac10045ccb4726825638d7402c43737992991369b22cfb94523c3fb295cf320855551b17860b7d7a61912231f1301150074c73fbd57cd06cf5c5064"' :
                                            'id="xs-components-links-module-FotoshnPageModule-b0ac445e6ac10045ccb4726825638d7402c43737992991369b22cfb94523c3fb295cf320855551b17860b7d7a61912231f1301150074c73fbd57cd06cf5c5064"' }>
                                            <li class="link">
                                                <a href="components/FotoshnPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FotoshnPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/FotoshnPageRoutingModule.html" data-type="entity-link" >FotoshnPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/LoginPageModule.html" data-type="entity-link" >LoginPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-LoginPageModule-fe8e6babbc5c31888bad16fc90113060fa127bdab8dfa8273744af1215a261be0dd78553a75d84266851e4b353c5dedd4ee8043bbe2284e9f11c7576b2d26bc0"' : 'data-bs-target="#xs-components-links-module-LoginPageModule-fe8e6babbc5c31888bad16fc90113060fa127bdab8dfa8273744af1215a261be0dd78553a75d84266851e4b353c5dedd4ee8043bbe2284e9f11c7576b2d26bc0"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-LoginPageModule-fe8e6babbc5c31888bad16fc90113060fa127bdab8dfa8273744af1215a261be0dd78553a75d84266851e4b353c5dedd4ee8043bbe2284e9f11c7576b2d26bc0"' :
                                            'id="xs-components-links-module-LoginPageModule-fe8e6babbc5c31888bad16fc90113060fa127bdab8dfa8273744af1215a261be0dd78553a75d84266851e4b353c5dedd4ee8043bbe2284e9f11c7576b2d26bc0"' }>
                                            <li class="link">
                                                <a href="components/ErrorMessageComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ErrorMessageComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/LoginPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >LoginPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/LoginPageRoutingModule.html" data-type="entity-link" >LoginPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/LogoutPageModule.html" data-type="entity-link" >LogoutPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-LogoutPageModule-969fb77aab904c1f51b798166ab51d026c43887d7eaa7bae213b7e5dc0a420339117d618b8773087401be41fbeb3048ae44ffd07d7151fe9fa4a8363021c2695"' : 'data-bs-target="#xs-components-links-module-LogoutPageModule-969fb77aab904c1f51b798166ab51d026c43887d7eaa7bae213b7e5dc0a420339117d618b8773087401be41fbeb3048ae44ffd07d7151fe9fa4a8363021c2695"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-LogoutPageModule-969fb77aab904c1f51b798166ab51d026c43887d7eaa7bae213b7e5dc0a420339117d618b8773087401be41fbeb3048ae44ffd07d7151fe9fa4a8363021c2695"' :
                                            'id="xs-components-links-module-LogoutPageModule-969fb77aab904c1f51b798166ab51d026c43887d7eaa7bae213b7e5dc0a420339117d618b8773087401be41fbeb3048ae44ffd07d7151fe9fa4a8363021c2695"' }>
                                            <li class="link">
                                                <a href="components/LogoutPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >LogoutPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/LogoutPageRoutingModule.html" data-type="entity-link" >LogoutPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/MapaPageModule.html" data-type="entity-link" >MapaPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-MapaPageModule-77500757d47e812e9719b71169df431df7f9ab222aefa2ada1cbcfdf76ba5356e7149a5254dcaecaf75880f2116f1c66a10ca040888599d8d6a07141843cd8b8"' : 'data-bs-target="#xs-components-links-module-MapaPageModule-77500757d47e812e9719b71169df431df7f9ab222aefa2ada1cbcfdf76ba5356e7149a5254dcaecaf75880f2116f1c66a10ca040888599d8d6a07141843cd8b8"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-MapaPageModule-77500757d47e812e9719b71169df431df7f9ab222aefa2ada1cbcfdf76ba5356e7149a5254dcaecaf75880f2116f1c66a10ca040888599d8d6a07141843cd8b8"' :
                                            'id="xs-components-links-module-MapaPageModule-77500757d47e812e9719b71169df431df7f9ab222aefa2ada1cbcfdf76ba5356e7149a5254dcaecaf75880f2116f1c66a10ca040888599d8d6a07141843cd8b8"' }>
                                            <li class="link">
                                                <a href="components/MapaPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MapaPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/MapaPageRoutingModule.html" data-type="entity-link" >MapaPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/NewPasswordPageModule.html" data-type="entity-link" >NewPasswordPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-NewPasswordPageModule-84ca10654e862ca20249b54d4494786bef3521fc20852d6950221c1f04b9a03005c1d5126fe3dd873dd2d113171af34a116100c257477d3ff1111a926365cb93"' : 'data-bs-target="#xs-components-links-module-NewPasswordPageModule-84ca10654e862ca20249b54d4494786bef3521fc20852d6950221c1f04b9a03005c1d5126fe3dd873dd2d113171af34a116100c257477d3ff1111a926365cb93"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-NewPasswordPageModule-84ca10654e862ca20249b54d4494786bef3521fc20852d6950221c1f04b9a03005c1d5126fe3dd873dd2d113171af34a116100c257477d3ff1111a926365cb93"' :
                                            'id="xs-components-links-module-NewPasswordPageModule-84ca10654e862ca20249b54d4494786bef3521fc20852d6950221c1f04b9a03005c1d5126fe3dd873dd2d113171af34a116100c257477d3ff1111a926365cb93"' }>
                                            <li class="link">
                                                <a href="components/NewPasswordPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NewPasswordPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/NewPasswordPageRoutingModule.html" data-type="entity-link" >NewPasswordPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/PopoverPageModule.html" data-type="entity-link" >PopoverPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-PopoverPageModule-66c854d50d222ea875555bf5c83e495b1e765ebd9259b1772ab3f717c5640732c88dc47c35eaec65a19655d92eb1afc0da884bdf55615c564bdbb1d889edd1f7"' : 'data-bs-target="#xs-components-links-module-PopoverPageModule-66c854d50d222ea875555bf5c83e495b1e765ebd9259b1772ab3f717c5640732c88dc47c35eaec65a19655d92eb1afc0da884bdf55615c564bdbb1d889edd1f7"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-PopoverPageModule-66c854d50d222ea875555bf5c83e495b1e765ebd9259b1772ab3f717c5640732c88dc47c35eaec65a19655d92eb1afc0da884bdf55615c564bdbb1d889edd1f7"' :
                                            'id="xs-components-links-module-PopoverPageModule-66c854d50d222ea875555bf5c83e495b1e765ebd9259b1772ab3f717c5640732c88dc47c35eaec65a19655d92eb1afc0da884bdf55615c564bdbb1d889edd1f7"' }>
                                            <li class="link">
                                                <a href="components/PopoverPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PopoverPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/PopoverPageRoutingModule.html" data-type="entity-link" >PopoverPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/PrinterPageModule.html" data-type="entity-link" >PrinterPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-PrinterPageModule-a8b4e727a315320ef75c14afa278de87a6c5d0059e421c875e16c49301eb0a565702a14bdd407aa71717ef3112b3d6d9a2bf664288d26ff75ae2731c46b65586"' : 'data-bs-target="#xs-components-links-module-PrinterPageModule-a8b4e727a315320ef75c14afa278de87a6c5d0059e421c875e16c49301eb0a565702a14bdd407aa71717ef3112b3d6d9a2bf664288d26ff75ae2731c46b65586"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-PrinterPageModule-a8b4e727a315320ef75c14afa278de87a6c5d0059e421c875e16c49301eb0a565702a14bdd407aa71717ef3112b3d6d9a2bf664288d26ff75ae2731c46b65586"' :
                                            'id="xs-components-links-module-PrinterPageModule-a8b4e727a315320ef75c14afa278de87a6c5d0059e421c875e16c49301eb0a565702a14bdd407aa71717ef3112b3d6d9a2bf664288d26ff75ae2731c46b65586"' }>
                                            <li class="link">
                                                <a href="components/PrinterPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PrinterPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/PrinterPageRoutingModule.html" data-type="entity-link" >PrinterPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/PropiedadPageModule.html" data-type="entity-link" >PropiedadPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-PropiedadPageModule-3fb8f81291e3217651e326206302f0a4e8e9f5cdde25ddb46383f184a04dd02a44a6612bf53712b4525c43bdc6d85debc6fd99a9b434fe389a3998afeef3d204"' : 'data-bs-target="#xs-components-links-module-PropiedadPageModule-3fb8f81291e3217651e326206302f0a4e8e9f5cdde25ddb46383f184a04dd02a44a6612bf53712b4525c43bdc6d85debc6fd99a9b434fe389a3998afeef3d204"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-PropiedadPageModule-3fb8f81291e3217651e326206302f0a4e8e9f5cdde25ddb46383f184a04dd02a44a6612bf53712b4525c43bdc6d85debc6fd99a9b434fe389a3998afeef3d204"' :
                                            'id="xs-components-links-module-PropiedadPageModule-3fb8f81291e3217651e326206302f0a4e8e9f5cdde25ddb46383f184a04dd02a44a6612bf53712b4525c43bdc6d85debc6fd99a9b434fe389a3998afeef3d204"' }>
                                            <li class="link">
                                                <a href="components/PropiedadPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PropiedadPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/PropiedadPageRoutingModule.html" data-type="entity-link" >PropiedadPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/RecoveryPageModule.html" data-type="entity-link" >RecoveryPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-RecoveryPageModule-b166c35fce34a6a0c5668af60639090c499a7c27146ebdf15051d618cfb0da546793e74ca997460bebebc682b551eecd8f5e717e70d14d7234288363d17ce1af"' : 'data-bs-target="#xs-components-links-module-RecoveryPageModule-b166c35fce34a6a0c5668af60639090c499a7c27146ebdf15051d618cfb0da546793e74ca997460bebebc682b551eecd8f5e717e70d14d7234288363d17ce1af"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-RecoveryPageModule-b166c35fce34a6a0c5668af60639090c499a7c27146ebdf15051d618cfb0da546793e74ca997460bebebc682b551eecd8f5e717e70d14d7234288363d17ce1af"' :
                                            'id="xs-components-links-module-RecoveryPageModule-b166c35fce34a6a0c5668af60639090c499a7c27146ebdf15051d618cfb0da546793e74ca997460bebebc682b551eecd8f5e717e70d14d7234288363d17ce1af"' }>
                                            <li class="link">
                                                <a href="components/RecoveryPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RecoveryPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/RecoveryPageRoutingModule.html" data-type="entity-link" >RecoveryPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/Tab1PageModule.html" data-type="entity-link" >Tab1PageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' : 'data-bs-target="#xs-components-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' :
                                            'id="xs-components-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' }>
                                            <li class="link">
                                                <a href="components/Tab1Page.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >Tab1Page</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#directives-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' : 'data-bs-target="#xs-directives-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' }>
                                        <span class="icon ion-md-code-working"></span>
                                        <span>Directives</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="directives-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' :
                                        'id="xs-directives-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' }>
                                        <li class="link">
                                            <a href="directives/ParallaxHeader.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ParallaxHeader</a>
                                        </li>
                                    </ul>
                                </li>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#pipes-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' : 'data-bs-target="#xs-pipes-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' }>
                                            <span class="icon ion-md-add"></span>
                                            <span>Pipes</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="pipes-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' :
                                            'id="xs-pipes-links-module-Tab1PageModule-1f3362ff8b1a29fb6a4f9943f259c0a798c66200f71d2ad218e9859ddf764334bacdb9798103afdb3ade921359c5929e2b39b983aa9c086ecd105068fe8cb322"' }>
                                            <li class="link">
                                                <a href="pipes/FilterPipe.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FilterPipe</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/Tab1PageRoutingModule.html" data-type="entity-link" >Tab1PageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/Tab2PageModule.html" data-type="entity-link" >Tab2PageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-Tab2PageModule-b75bedb1f36e2d6dcf18bf9e7f1d628d598e303a48034069b26d70867104071425de7113d776aa0984ad34a55274574eed587e450e9d43e25786ca6282898354"' : 'data-bs-target="#xs-components-links-module-Tab2PageModule-b75bedb1f36e2d6dcf18bf9e7f1d628d598e303a48034069b26d70867104071425de7113d776aa0984ad34a55274574eed587e450e9d43e25786ca6282898354"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-Tab2PageModule-b75bedb1f36e2d6dcf18bf9e7f1d628d598e303a48034069b26d70867104071425de7113d776aa0984ad34a55274574eed587e450e9d43e25786ca6282898354"' :
                                            'id="xs-components-links-module-Tab2PageModule-b75bedb1f36e2d6dcf18bf9e7f1d628d598e303a48034069b26d70867104071425de7113d776aa0984ad34a55274574eed587e450e9d43e25786ca6282898354"' }>
                                            <li class="link">
                                                <a href="components/Tab2Page.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >Tab2Page</a>
                                            </li>
                                        </ul>
                                    </li>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#pipes-links-module-Tab2PageModule-b75bedb1f36e2d6dcf18bf9e7f1d628d598e303a48034069b26d70867104071425de7113d776aa0984ad34a55274574eed587e450e9d43e25786ca6282898354"' : 'data-bs-target="#xs-pipes-links-module-Tab2PageModule-b75bedb1f36e2d6dcf18bf9e7f1d628d598e303a48034069b26d70867104071425de7113d776aa0984ad34a55274574eed587e450e9d43e25786ca6282898354"' }>
                                            <span class="icon ion-md-add"></span>
                                            <span>Pipes</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="pipes-links-module-Tab2PageModule-b75bedb1f36e2d6dcf18bf9e7f1d628d598e303a48034069b26d70867104071425de7113d776aa0984ad34a55274574eed587e450e9d43e25786ca6282898354"' :
                                            'id="xs-pipes-links-module-Tab2PageModule-b75bedb1f36e2d6dcf18bf9e7f1d628d598e303a48034069b26d70867104071425de7113d776aa0984ad34a55274574eed587e450e9d43e25786ca6282898354"' }>
                                            <li class="link">
                                                <a href="pipes/FilterPipe.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FilterPipe</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/Tab2PageRoutingModule.html" data-type="entity-link" >Tab2PageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/Tab3PageModule.html" data-type="entity-link" >Tab3PageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-Tab3PageModule-3d99216f2793c11048a4ad3deeb74ef35274054b0becb84a82db8c23c69dd292d0f71697033f589d020b69c2da1e4029171fba8536172e5439dcf2e84a82855f"' : 'data-bs-target="#xs-components-links-module-Tab3PageModule-3d99216f2793c11048a4ad3deeb74ef35274054b0becb84a82db8c23c69dd292d0f71697033f589d020b69c2da1e4029171fba8536172e5439dcf2e84a82855f"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-Tab3PageModule-3d99216f2793c11048a4ad3deeb74ef35274054b0becb84a82db8c23c69dd292d0f71697033f589d020b69c2da1e4029171fba8536172e5439dcf2e84a82855f"' :
                                            'id="xs-components-links-module-Tab3PageModule-3d99216f2793c11048a4ad3deeb74ef35274054b0becb84a82db8c23c69dd292d0f71697033f589d020b69c2da1e4029171fba8536172e5439dcf2e84a82855f"' }>
                                            <li class="link">
                                                <a href="components/Tab3Page.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >Tab3Page</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/Tab3PageRoutingModule.html" data-type="entity-link" >Tab3PageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/TabsPageModule.html" data-type="entity-link" >TabsPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-TabsPageModule-dc93590fcd51989cf2be001df22f204fb41bc791691c0515c89872850cdf21bdbc804a684cd85920a619fe6af992e60c324587eb378529eb406f77d16a295454"' : 'data-bs-target="#xs-components-links-module-TabsPageModule-dc93590fcd51989cf2be001df22f204fb41bc791691c0515c89872850cdf21bdbc804a684cd85920a619fe6af992e60c324587eb378529eb406f77d16a295454"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-TabsPageModule-dc93590fcd51989cf2be001df22f204fb41bc791691c0515c89872850cdf21bdbc804a684cd85920a619fe6af992e60c324587eb378529eb406f77d16a295454"' :
                                            'id="xs-components-links-module-TabsPageModule-dc93590fcd51989cf2be001df22f204fb41bc791691c0515c89872850cdf21bdbc804a684cd85920a619fe6af992e60c324587eb378529eb406f77d16a295454"' }>
                                            <li class="link">
                                                <a href="components/TabsPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TabsPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/TabsPageRoutingModule.html" data-type="entity-link" >TabsPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/TallerhnPageModule.html" data-type="entity-link" >TallerhnPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-TallerhnPageModule-93a806fe438148e31cb83af87af0da5a351d0c6e6b6920391d80b1f2829d73f85a1b721f5d36865783cc511c622b41645e90f190e7a33c7756f60990699ff3c9"' : 'data-bs-target="#xs-components-links-module-TallerhnPageModule-93a806fe438148e31cb83af87af0da5a351d0c6e6b6920391d80b1f2829d73f85a1b721f5d36865783cc511c622b41645e90f190e7a33c7756f60990699ff3c9"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-TallerhnPageModule-93a806fe438148e31cb83af87af0da5a351d0c6e6b6920391d80b1f2829d73f85a1b721f5d36865783cc511c622b41645e90f190e7a33c7756f60990699ff3c9"' :
                                            'id="xs-components-links-module-TallerhnPageModule-93a806fe438148e31cb83af87af0da5a351d0c6e6b6920391d80b1f2829d73f85a1b721f5d36865783cc511c622b41645e90f190e7a33c7756f60990699ff3c9"' }>
                                            <li class="link">
                                                <a href="components/TallerhnPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TallerhnPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/TallerhnPageRoutingModule.html" data-type="entity-link" >TallerhnPageRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/TerceroPageModule.html" data-type="entity-link" >TerceroPageModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-TerceroPageModule-3b7687b8d6be02ab28809e5eb042726d20261ac967fba45051423240a62e12d64f8e6e15dcef6144142d4ed142e33111fe3b04e0f9208487e5f212f15fc88199"' : 'data-bs-target="#xs-components-links-module-TerceroPageModule-3b7687b8d6be02ab28809e5eb042726d20261ac967fba45051423240a62e12d64f8e6e15dcef6144142d4ed142e33111fe3b04e0f9208487e5f212f15fc88199"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-TerceroPageModule-3b7687b8d6be02ab28809e5eb042726d20261ac967fba45051423240a62e12d64f8e6e15dcef6144142d4ed142e33111fe3b04e0f9208487e5f212f15fc88199"' :
                                            'id="xs-components-links-module-TerceroPageModule-3b7687b8d6be02ab28809e5eb042726d20261ac967fba45051423240a62e12d64f8e6e15dcef6144142d4ed142e33111fe3b04e0f9208487e5f212f15fc88199"' }>
                                            <li class="link">
                                                <a href="components/TerceroPage.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TerceroPage</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/TerceroPageRoutingModule.html" data-type="entity-link" >TerceroPageRoutingModule</a>
                            </li>
                </ul>
                </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/Formatos.html" data-type="entity-link" >Formatos</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/ApiService.html" data-type="entity-link" >ApiService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthenticationService.html" data-type="entity-link" >AuthenticationService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/FormatosService.html" data-type="entity-link" >FormatosService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/GlobalService.html" data-type="entity-link" >GlobalService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/HttpService.html" data-type="entity-link" >HttpService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LinkcheckService.html" data-type="entity-link" >LinkcheckService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LocateService.html" data-type="entity-link" >LocateService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ScreenlockService.html" data-type="entity-link" >ScreenlockService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SignatureService.html" data-type="entity-link" >SignatureService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ToastService.html" data-type="entity-link" >ToastService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/WalkguideService.html" data-type="entity-link" >WalkguideService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interceptors-links"' :
                            'data-bs-target="#xs-interceptors-links"' }>
                            <span class="icon ion-ios-swap"></span>
                            <span>Interceptors</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="interceptors-links"' : 'id="xs-interceptors-links"' }>
                            <li class="link">
                                <a href="interceptors/JwtInterceptor.html" data-type="entity-link" >JwtInterceptor</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#guards-links"' :
                            'data-bs-target="#xs-guards-links"' }>
                            <span class="icon ion-ios-lock"></span>
                            <span>Guards</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="guards-links"' : 'id="xs-guards-links"' }>
                            <li class="link">
                                <a href="guards/AuthGuard.html" data-type="entity-link" >AuthGuard</a>
                            </li>
                            <li class="link">
                                <a href="guards/AutoLoginGuard.html" data-type="entity-link" >AutoLoginGuard</a>
                            </li>
                            <li class="link">
                                <a href="guards/IntroGuard.html" data-type="entity-link" >IntroGuard</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/Ajustador.html" data-type="entity-link" >Ajustador</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ajustadorHn.html" data-type="entity-link" >ajustadorHn</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Atenciones.html" data-type="entity-link" >Atenciones</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/clienteHn.html" data-type="entity-link" >clienteHn</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/culpable.html" data-type="entity-link" >culpable</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/danioVehiculo.html" data-type="entity-link" >danioVehiculo</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/datosTercero.html" data-type="entity-link" >datosTercero</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Expedientes.html" data-type="entity-link" >Expedientes</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Formulario.html" data-type="entity-link" >Formulario</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/foto.html" data-type="entity-link" >foto</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ImgFormularion.html" data-type="entity-link" >ImgFormularion</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Marca.html" data-type="entity-link" >Marca</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/personaHn.html" data-type="entity-link" >personaHn</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PropiedadDaniadaSiniestro.html" data-type="entity-link" >PropiedadDaniadaSiniestro</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/propiedadPrivada.html" data-type="entity-link" >propiedadPrivada</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/propiedaPrivadaHn.html" data-type="entity-link" >propiedaPrivadaHn</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ResponseAtenciones.html" data-type="entity-link" >ResponseAtenciones</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ResponseUser.html" data-type="entity-link" >ResponseUser</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Siniestro.html" data-type="entity-link" >Siniestro</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Taller.html" data-type="entity-link" >Taller</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Tercero.html" data-type="entity-link" >Tercero</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/terceroSQL.html" data-type="entity-link" >terceroSQL</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TercerosSiniestro.html" data-type="entity-link" >TercerosSiniestro</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/tipoCombustible.html" data-type="entity-link" >tipoCombustible</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/tipoConductor.html" data-type="entity-link" >tipoConductor</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/tipoFirma.html" data-type="entity-link" >tipoFirma</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/tipofotos.html" data-type="entity-link" >tipofotos</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/tipoLicencia.html" data-type="entity-link" >tipoLicencia</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TipoSiniestros.html" data-type="entity-link" >TipoSiniestros</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/tipoSolicitante.html" data-type="entity-link" >tipoSolicitante</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/User.html" data-type="entity-link" >User</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/vehiculoTercero.html" data-type="entity-link" >vehiculoTercero</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});