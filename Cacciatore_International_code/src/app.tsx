import { Bot, Cpu, Mail, MapPin, Phone, Sparkles, Zap, ArrowRight, Users, Building2, Globe, Shield, TrendingUp, CheckCircle, Target, BarChart3, Clock, DollarSign, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-red-900/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-red-600 to-red-800 rounded-lg shadow-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                Cacciatore International
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="text-gray-300 hover:text-red-400 transition-colors">O nás</a>
              <a href="#products" className="text-gray-300 hover:text-red-400 transition-colors">Produkty</a>
              <a href="#contact" className="text-gray-300 hover:text-red-400 transition-colors">Kontakt</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-red-900/20 backdrop-blur-sm rounded-full border border-red-800/30 shadow-lg mb-8">
              <Sparkles className="w-4 h-4 text-red-400 mr-2" />
              <span className="text-sm font-medium text-red-100">Budúcnosť automatizácie je tu</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              <span className="bg-gradient-to-r from-gray-100 via-red-100 to-gray-200 bg-clip-text text-transparent">
                Revolúcia v
              </span>
              <br />
              <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent">
                AI & Automatizácii
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Cacciatore International je priekopník v oblasti umelej inteligencie a automatizácie procesov. 
              Transformujeme spôsob, akým firmy pracujú, pomocou najmodernejších technológií.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 text-white px-8 py-3 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                Zistiť viac
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="border-2 border-red-600 text-red-400 hover:bg-red-900/20 hover:text-red-300 px-8 py-3 text-lg backdrop-blur-sm">
                Kontaktujte nás
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-100 to-red-200 bg-clip-text text-transparent">
                O spoločnosti
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Sme moderná IT spoločnosť špecializujúca sa na vývoj AI riešení a automatizáciu 
              podnikových procesov pre firmy po celom svete.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-gray-800/70 backdrop-blur-sm border-red-800/30 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-red-700/50">
              <CardHeader className="text-center">
                <div className="p-4 bg-gradient-to-br from-red-500 to-red-700 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-100">Expertný tím</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-300 text-lg leading-relaxed">
                  Náš tím tvoria špičkoví odborníci v oblasti AI, strojového učenia a automatizácie s mnoholetými skúsenosťami.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/70 backdrop-blur-sm border-red-800/30 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-red-700/50">
              <CardHeader className="text-center">
                <div className="p-4 bg-gradient-to-br from-red-600 to-red-800 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-100">Globálny dosah</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-300 text-lg leading-relaxed">
                  Spolupracujeme s klientmi po celom svete a dodávame riešenia, ktoré zodpovedajú najvyšším medzinárodným štandardom.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/70 backdrop-blur-sm border-red-800/30 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-red-700/50">
              <CardHeader className="text-center">
                <div className="p-4 bg-gradient-to-br from-red-700 to-red-900 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-100">Spoľahlivosť</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-300 text-lg leading-relaxed">
                  Poskytujeme bezpečné a spoľahlivé riešenia so zárukou kvality a nepretržitou technickou podporou.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-100 to-red-200 bg-clip-text text-transparent">
                Naše produkty
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Inovatívne riešenia pre automatizáciu a umelú inteligenciu, ktoré posunú vašu firmu do budúcnosti.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* DEATH TRADER PRO */}
            <Card className="group bg-gray-800/90 backdrop-blur-sm border border-red-700/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-red-600/60">
              <CardHeader>
                <div className="p-3 bg-gradient-to-br from-red-500 to-red-700 rounded-lg w-fit mb-4 group-hover:from-red-600 group-hover:to-red-800 transition-all duration-300 shadow-lg">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="text-2xl font-bold text-white hover:text-red-300 p-0 h-auto justify-start">
                      Bot Trading
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-800/95 backdrop-blur-lg border-red-700/50">
                    <DialogHeader>
                      <DialogTitle className="text-3xl font-bold text-white flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-red-500 to-red-700 rounded-lg">
                          <TrendingUp className="w-8 h-8 text-white" />
                        </div>
                        Bot Trading - Automatizované obchodovanie
                      </DialogTitle>
                      <DialogDescription className="text-gray-300 text-lg mt-4">
                        Revolučné riešenie pre automatizované obchodovanie využívajúce najmodernejšie AI algoritmy a strojové učenie.
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-8 mt-6">
                      <div className="bg-gray-700/50 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-red-300 mb-4 flex items-center gap-2">
                          <Target className="w-6 h-6" />
                          Čo ponúkame
                        </h3>
                        <p className="text-gray-200 leading-relaxed mb-4">
                          Naša platforma Bot Trading využíva pokročilé algoritmy umelej inteligencie na analýzu finančných trhov v reálnom čase. 
                          Systém dokáže identifikovať príležitosti, vykonávať obchody a riadiť riziko automaticky, 24 hodín denne.
                        </p>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Algoritmické obchodovanie s AI
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Pokročilé riadenie rizík
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Analýza trhových trendov
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Backtesting stratégií
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Portfólio optimalizácia
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Real-time monitoring
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-700/50 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-red-300 mb-4 flex items-center gap-2">
                          <BarChart3 className="w-6 h-6" />
                          Kľúčové benefity
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="flex items-start gap-3">
                              <DollarSign className="w-6 h-6 text-green-400 mt-1" />
                              <div>
                                <h4 className="font-semibold text-gray-100">Zvýšená ziskovosť</h4>
                                <p className="text-gray-300 text-sm">AI algoritmy identifikujú príležitosti, ktoré človek môže prehliadnuť</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Clock className="w-6 h-6 text-blue-400 mt-1" />
                              <div>
                                <h4 className="font-semibold text-gray-100">24/7 obchodovanie</h4>
                                <p className="text-gray-300 text-sm">Nepretržité monitorovanie a obchodovanie na globálnych trhoch</p>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="flex items-start gap-3">
                              <Shield className="w-6 h-6 text-yellow-400 mt-1" />
                              <div>
                                <h4 className="font-semibold text-gray-100">Minimalizácia rizík</h4>
                                <p className="text-gray-300 text-sm">Pokročilé algoritmy na riadenie rizík a ochranu kapitálu</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Lightbulb className="w-6 h-6 text-purple-400 mt-1" />
                              <div>
                                <h4 className="font-semibold text-gray-100">Strojové učenie</h4>
                                <p className="text-gray-300 text-sm">Systém sa kontinuálne zlepšuje na základe historických dát</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-red-900/30 to-red-800/30 rounded-lg p-6 border border-red-700/50">
                        <h3 className="text-xl font-bold text-red-300 mb-3">Prečo si vybrať naše riešenie?</h3>
                        <p className="text-gray-200 leading-relaxed">
                          Naša platforma Bot Trading kombinuje najnovšie technológie v oblasti umelej inteligencie s hlbokými znalosťami finančných trhov. 
                          Poskytujeme komplexné riešenie, ktoré zahŕňa vývoj stratégií, implementáciu, testovanie aj správu portfólia.
                        </p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
                <CardDescription className="text-gray-100 text-lg font-medium">
                  Automatizované obchodovanie
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-200 leading-relaxed mb-4 font-medium">
                  Pokročilé obchodné roboty využívajúce AI algoritmy pre automatizované obchodovanie na finančných trhoch s vysokou presnosťou a rýchlosťou.
                </p>
                <ul className="text-sm text-gray-100 space-y-2">
                  <li className="flex items-center font-medium"><Zap className="w-4 h-4 text-red-300 mr-2" />Algoritmické obchodovanie</li>
                  <li className="flex items-center font-medium"><Zap className="w-4 h-4 text-red-300 mr-2" />Riadenie rizík</li>
                  <li className="flex items-center font-medium"><Zap className="w-4 h-4 text-red-300 mr-2" />Analýza trhových trendov</li>
                </ul>
              </CardContent>
            </Card>

            {/* Automation Product */}
            <Card className="group bg-gray-800/90 backdrop-blur-sm border border-red-700/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-red-600/60">
              <CardHeader>
                <div className="p-3 bg-gradient-to-br from-red-600 to-red-800 rounded-lg w-fit mb-4 group-hover:from-red-700 group-hover:to-red-900 transition-all duration-300 shadow-lg">
                  <Cpu className="w-8 h-8 text-white" />
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="text-2xl font-bold text-white hover:text-red-300 p-0 h-auto justify-start">
                      Automatizácia procesov
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-800/95 backdrop-blur-lg border-red-700/50">
                    <DialogHeader>
                      <DialogTitle className="text-3xl font-bold text-white flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-red-600 to-red-800 rounded-lg">
                          <Cpu className="w-8 h-8 text-white" />
                        </div>
                        Automatizácia procesov
                      </DialogTitle>
                      <DialogDescription className="text-gray-300 text-lg mt-4">
                        Komplexné riešenia pre automatizáciu podnikových procesov, AI chatboty a RPA systémy.
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-8 mt-6">
                      <div className="bg-gray-700/50 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-red-300 mb-4 flex items-center gap-2">
                          <Bot className="w-6 h-6" />
                          AI Chatboty a konverzačné systémy
                        </h3>
                        <p className="text-gray-200 leading-relaxed mb-4">
                          Vyvinuté na mieru pre vaše potreby, naše AI chatboty zlepšujú zákaznícku podporu 
                          a automatizujú komunikáciu s klientmi 24/7. Systémy využívajú najmodernejšie 
                          technológie prirodzeného spracovania jazyka.
                        </p>
                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              Prirodzená konverzácia
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              Viacjazyčná podpora
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              Integrácia s CRM
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              Sentiment analýza
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              Učenie z konverzácií
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              API integrácie
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-700/50 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-red-300 mb-4 flex items-center gap-2">
                          <Cpu className="w-6 h-6" />
                          RPA a automatizácia workflow
                        </h3>
                        <p className="text-gray-200 leading-relaxed mb-4">
                          Automatizujeme opakujúce sa úlohy a optimalizujeme firemné procesy pre zvýšenie 
                          efektívnosti a zníženie nákladov. Naše RPA riešenia pokrývajú široké spektrum aplikácií.
                        </p>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Dokumentové procesy
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Dátové analýzy
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Workflow management
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Email automatizácia
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Reportovanie
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Systémové integrácie
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-red-900/30 to-red-800/30 rounded-lg p-6 border border-red-700/50">
                        <h3 className="text-xl font-bold text-red-300 mb-3">ROI a úspory nákladov</h3>
                        <p className="text-gray-200 leading-relaxed">
                          Naše automatizačné riešenia prinášajú priemernú úsporu nákladov 40-60% na automatizovaných procesoch 
                          a zvyšujú produktivitu tímov o 200-300%. Investícia sa zvyčajne vráti do 6-12 mesiacov.
                        </p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
                <CardDescription className="text-gray-100 text-lg font-medium">
                  Inteligentné konverzačné systémy a RPA
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-200 leading-relaxed mb-4 font-medium">
                  Vyvinuté na mieru pre vaše potreby, naše AI chatboty zlepšujú zákaznícku podporu a automatizujú komunikáciu s klientmi 24/7 spolu s RPA riešeniami.
                </p>
                <ul className="text-sm text-gray-100 space-y-2">
                  <li className="flex items-center font-medium"><Zap className="w-4 h-4 text-red-300 mr-2" />Prirodzená konverzácia</li>
                  <li className="flex items-center font-medium"><Zap className="w-4 h-4 text-red-300 mr-2" />Viacjazyčná podpora</li>
                  <li className="flex items-center font-medium"><Zap className="w-4 h-4 text-red-300 mr-2" />Integrácia s CRM</li>
                </ul>
              </CardContent>
            </Card>

            {/* Enterprise AI Product */}
            <Card className="group bg-gray-800/90 backdrop-blur-sm border border-red-700/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-red-600/60">
              <CardHeader>
                <div className="p-3 bg-gradient-to-br from-red-700 to-red-900 rounded-lg w-fit mb-4 group-hover:from-red-800 group-hover:to-red-950 transition-all duration-300 shadow-lg">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="text-2xl font-bold text-white hover:text-red-300 p-0 h-auto justify-start">
                      Enterprise AI
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-800/95 backdrop-blur-lg border-red-700/50">
                    <DialogHeader>
                      <DialogTitle className="text-3xl font-bold text-white flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-red-700 to-red-900 rounded-lg">
                          <Building2 className="w-8 h-8 text-white" />
                        </div>
                        Enterprise AI Solutions
                      </DialogTitle>
                      <DialogDescription className="text-gray-300 text-lg mt-4">
                        Komplexné AI riešenia navrhnuté špeciálne pre veľké firmy a enterprise organizácie.
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-8 mt-6">
                      <div className="bg-gray-700/50 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-red-300 mb-4 flex items-center gap-2">
                          <BarChart3 className="w-6 h-6" />
                          Prediktívne analýzy a Business Intelligence
                        </h3>
                        <p className="text-gray-200 leading-relaxed mb-4">
                          Rozsiahla AI implementácia zahŕňajúca prediktívne analýzy, personalizáciu a inteligentné 
                          rozhodovanie. Naše enterprise riešenia pomáhajú veľkým organizáciám maximalizovať 
                          hodnotu z ich dát a automatizovať komplexné procesy.
                        </p>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Prediktívne modelovanie
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Business intelligence dashboardy
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Škálovateľná architektúra
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Real-time dátová analytika
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Automatizované reportovanie
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                              Multi-cloud podpora
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-700/50 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-red-300 mb-4 flex items-center gap-2">
                          <Shield className="w-6 h-6" />
                          Bezpečnosť a compliance
                        </h3>
                        <p className="text-gray-200 leading-relaxed mb-4">
                          Všetky naše enterprise riešenia sú navrhnuté s ohľadom na najvyššie bezpečnostné 
                          štandardy a regulačné požiadavky. Zabezpečujeme GDPR compliance, SOC 2 certifikáciu 
                          a enterprise-grade zabezpečenie.
                        </p>
                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              GDPR compliance
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              End-to-end šifrovanie
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              SOC 2 certifikácia
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              Audit logging
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              Role-based prístup
                            </div>
                            <div className="flex items-center text-gray-200">
                              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                              Penetračné testovanie
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-700/50 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-red-300 mb-4 flex items-center gap-2">
                          <Users className="w-6 h-6" />
                          Implementácia a podpora
                        </h3>
                        <p className="text-gray-200 leading-relaxed mb-4">
                          Poskytujeme end-to-end implementáciu s dedikovaným tímom expertov, školenia pre 
                          vaše tímy a 24/7 technickú podporu. Naš prístup zahŕňa postupnú migráciu 
                          a minimálne narušenie existujúcich procesov.
                        </p>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-gray-100">Implementácia</h4>
                            <div className="space-y-2">
                              <div className="flex items-center text-gray-200">
                                <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                                Dedikovaný project manager
                              </div>
                              <div className="flex items-center text-gray-200">
                                <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                                Postupná migrácia
                              </div>
                              <div className="flex items-center text-gray-200">
                                <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                                Testovanie a validácia
                              </div>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <h4 className="font-semibold text-gray-100">Podpora</h4>
                            <div className="space-y-2">
                              <div className="flex items-center text-gray-200">
                                <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                                24/7 technická podpora
                              </div>
                              <div className="flex items-center text-gray-200">
                                <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                                Školenia a workshopy
                              </div>
                              <div className="flex items-center text-gray-200">
                                <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                                Kontinuálne aktualizácie
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-red-900/30 to-red-800/30 rounded-lg p-6 border border-red-700/50">
                        <h3 className="text-xl font-bold text-red-300 mb-3">Prečo Enterprise AI?</h3>
                        <p className="text-gray-200 leading-relaxed">
                          Naše Enterprise AI riešenia prinášajú priemernú úsporu nákladov 30-50% na dátových 
                          procesoch, zvyšujú presnosť rozhodnutí o 40% a umožňujú spracovanie 10x väčších 
                          objemov dát v reálnom čase. Investícia do Enterprise AI sa vracia priemerne za 8-18 mesiacov.
                        </p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
                <CardDescription className="text-gray-100 text-lg font-medium">
                  Komplexné AI riešenia pre veľké firmy
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-200 leading-relaxed mb-4 font-medium">
                  Rozsiahla AI implementácia zahŕňajúca prediktívne analýzy, 
                  personalizáciu a inteligentné rozhodovanie.
                </p>
                <ul className="text-sm text-gray-100 space-y-2">
                  <li className="flex items-center font-medium"><Zap className="w-4 h-4 text-red-300 mr-2" />Prediktívne modelovanie</li>
                  <li className="flex items-center font-medium"><Zap className="w-4 h-4 text-red-300 mr-2" />Business intelligence</li>
                  <li className="flex items-center font-medium"><Zap className="w-4 h-4 text-red-300 mr-2" />Škálovateľná architektúra</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-100 to-red-200 bg-clip-text text-transparent">
                Kontaktujte nás
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Sme pripravení diskutovať o vašich potrebách a nájsť najlepšie riešenie pre vašu firmu.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Card className="bg-gray-800/80 backdrop-blur-sm border-red-800/30 shadow-xl p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-gradient-to-br from-red-500 to-red-700 rounded-lg shadow-lg">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-100 mb-2">E-mail</h3>
                    <p className="text-gray-300 text-lg">info@cacciatore-international.com</p>
                    <p className="text-gray-400">business@cacciatore-international.com</p>
                  </div>
                </div>
              </Card>

              <Card className="bg-gray-800/80 backdrop-blur-sm border-red-800/30 shadow-xl p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-gradient-to-br from-red-600 to-red-800 rounded-lg shadow-lg">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-100 mb-2">Telefón</h3>
                    <p className="text-gray-300 text-lg">+421 XXX XXX XXX</p>
                    <p className="text-gray-400">Pondelok - Piatok, 9:00 - 18:00</p>
                  </div>
                </div>
              </Card>

              <Card className="bg-gray-800/80 backdrop-blur-sm border-red-800/30 shadow-xl p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-gradient-to-br from-red-700 to-red-900 rounded-lg shadow-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-100 mb-2">Sídlo</h3>
                    <p className="text-gray-300 text-lg">Cacciatore International LLT FZO</p>
                    <p className="text-gray-400">Dubaj, Spojené arabské emiráty</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-red-800/30 p-8">
              <h3 className="text-2xl font-bold text-gray-100 mb-6">Napíšte nám</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Meno a priezvisko</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-gray-700/70 border border-red-800/30 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 text-gray-100 placeholder-gray-400"
                    placeholder="Zadajte vaše meno..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">E-mailová adresa</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 bg-gray-700/70 border border-red-800/30 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 text-gray-100 placeholder-gray-400"
                    placeholder="Zadajte váš e-mail..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Správa</label>
                  <textarea 
                    rows={4} 
                    className="w-full px-4 py-3 bg-gray-700/70 border border-red-800/30 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 resize-none text-gray-100 placeholder-gray-400"
                    placeholder="Popíšte vaše požiadavky..."
                  ></textarea>
                </div>
                <Button className="w-full bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 text-white py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300">
                  Odoslať správu
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-red-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="p-2 bg-gradient-to-br from-red-600 to-red-800 rounded-lg shadow-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">Cacciatore International</span>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-300">© 2024 Cacciatore International LLT FZO</p>
              <p className="text-gray-400 text-sm mt-1">Inovácie v AI a automatizácii procesov</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App