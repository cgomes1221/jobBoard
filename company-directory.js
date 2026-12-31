const companyDirectory = (() => {
  const curated = [
    ["Anthropic","AI","https://www.anthropic.com/careers"],
    ["Appcues","Product Software","https://www.appcues.com/careers"],
    ["Arcadia","Healthcare Tech","https://arcadia.io/careers/"],
    ["Benchling","Healthcare Tech","https://www.benchling.com/careers"],
    ["CarGurus","Marketplaces","https://careers.cargurus.com/us/en"],
    ["Cloudflare","Cybersecurity","https://www.cloudflare.com/careers/"],
    ["Cohere","AI","https://cohere.com/careers"],
    ["Datadog","Cloud & Data","https://careers.datadoghq.com/"],
    ["Fivetran","Cloud & Data","https://www.fivetran.com/careers"],
    ["Freshworks","Business Software","https://www.freshworks.com/company/careers/"],
    ["Grafana Labs","Cloud & Data","https://grafana.com/careers/"],
    ["HubSpot","Business Software","https://careers.hubspot.com/en/"],
    ["InterSystems","Cloud & Data","https://www.intersystems.com/data-technology-company/careers/"],
    ["Klaviyo","Business Software","https://www.klaviyo.com/careers"],
    ["LaunchDarkly","Developer Tools","https://launchdarkly.com/careers/"],
    ["MongoDB","Cloud & Data","https://www.mongodb.com/company/careers"],
    ["Netskope","Cybersecurity","https://www.netskope.com/company/careers"],
    ["n8n","Developer Tools","https://n8n.io/careers/"],
    ["Samsara","Business Software","https://www.samsara.com/company/careers"],
    ["Semgrep","Cybersecurity","https://semgrep.dev/about/careers/"],
    ["Snyk","Cybersecurity","https://snyk.io/careers/"],
    ["Starburst","Cloud & Data","https://www.starburst.io/careers/"],
    ["Tulip Interfaces","Business Software","https://tulip.co/careers/"],
    ["Veeva Systems","Healthcare Tech","https://careers.veeva.com/"],
    ["Zscaler","Cybersecurity","https://www.zscaler.com/careers"],
    ["3ive","Industrial Tech","https://jobs.ashbyhq.com/3ive"],
    ["7AI","Cybersecurity","https://jobs.ashbyhq.com/sevenai"],
    ["AcuityMD","Business Software","https://job-boards.greenhouse.io/acuitymd"],
    ["Adaptive","Business Software","https://jobs.ashbyhq.com/Adaptive"],
    ["adjoe","Advertising & Marketing","https://jobs.ashbyhq.com/adjoe"],
    ["Aikido Security","Cybersecurity","https://aikidosecurity.recruitee.com/"],
    ["AirGarage","Marketplaces","https://jobs.ashbyhq.com/airgarage"],
    ["Allego","Business Software","https://job-boards.greenhouse.io/allego"],
    ["AllSpice","Developer Tools","https://jobs.ashbyhq.com/allspice"],
    ["Amazon","Marketplaces","https://www.amazon.jobs/en/"],
    ["Amazon Web Services","Cloud & Data","https://www.amazon.jobs/content/en/teams/amazon-web-services"],
    ["Ambient.ai","AI","https://jobs.ashbyhq.com/ambient.ai"],
    ["Amplitude","Cloud & Data","https://jobs.ashbyhq.com/amplitude"],
    ["Anaqua","Business Software","https://apply.workable.com/anaqua/"],
    ["Appian","Business Software","https://job-boards.greenhouse.io/appian"],
    ["Applause","Professional Services","https://jobs.ashbyhq.com/applausejobs"],
    ["Aquant","Business Software","https://jobs.ashbyhq.com/Aquant"],
    ["Ashby","HR & Recruiting","https://jobs.ashbyhq.com/Ashby"],
    ["Assail","Cybersecurity","https://job-boards.greenhouse.io/assail"],
    ["Astronomer","Cloud & Data","https://jobs.ashbyhq.com/astronomer"],
    ["Ataccama","Cloud & Data","https://jobs.lever.co/ataccama"],
    ["Attain","Advertising & Marketing","https://job-boards.greenhouse.io/attain"],
    ["Avela","Professional Services","https://job-boards.greenhouse.io/avela"],
    ["Axon","Industrial Tech","https://job-boards.greenhouse.io/axon"],
    ["Azul","Developer Tools","https://jobs.lever.co/azul"],
    ["B-Stock","Marketplaces","https://job-boards.greenhouse.io/bstocksolutions"],
    ["BAO","Professional Services","https://jobs.lever.co/baoinc"],
    ["Belisar","Business Software","https://jobs.ashbyhq.com/belisar",["Pryzm-"]],
    ["BeyondTrust","Cybersecurity","https://job-boards.greenhouse.io/beyondtrust"],
    ["Black Duck","Cybersecurity","https://job-boards.greenhouse.io/blackduck"],
    ["Blitzy","AI","https://jobs.ashbyhq.com/blitzy"],
    ["BLP Digital","Business Software","https://jobs.ashbyhq.com/blp-digital"],
    ["BlueCat","Cybersecurity","https://jobs.lever.co/bluecatnetworks"],
    ["Boredm","Business Software","https://jobs.ashbyhq.com/boredm"],
    ["Boston Scientific","Healthcare Tech","https://jobs.bostonscientific.com/"],
    ["Box","Business Software","https://job-boards.greenhouse.io/boxinc"],
    ["CDM Smith","Professional Services","https://www.cdmsmith.com/en/careers"],
    ["Chainguard","Cybersecurity","https://job-boards.greenhouse.io/chainguard"],
    ["Chamelio","Business Software","https://jobs.ashbyhq.com/chamelio"],
    ["Chowbus","Business Software","https://job-boards.greenhouse.io/chowbus"],
    ["Cisco (Splunk)","Cybersecurity","https://cisco.wd5.myworkdayjobs.com/Cisco_Careers"],
    ["ClickUp","Business Software","https://jobs.ashbyhq.com/clickup"],
    ["Cloud Capital","Cloud & Data","https://jobs.ashbyhq.com/cloudcapital"],
    ["CloudZero","Cloud & Data","https://jobs.ashbyhq.com/CloudZero"],
    ["CodeRabbit","Developer Tools","https://jobs.ashbyhq.com/coderabbit"],
    ["commercetools","Business Software","https://job-boards.greenhouse.io/commercetools"],
    ["Contentsquare","Cloud & Data","https://jobs.lever.co/contentsquare"],
    ["Coralogix","Cloud & Data","https://coralogix.com/careers/"],
    ["CreatorIQ","Advertising & Marketing","https://jobs.ashbyhq.com/creatoriq"],
    ["Criteo","Advertising & Marketing","https://careers.criteo.com/en/"],
    ["Databento","Cloud & Data","https://job-boards.greenhouse.io/databento"],
    ["DealRoom","Business Software","https://jobs.ashbyhq.com/DealRoom%20Inc"],
    ["Decagon","AI","https://jobs.ashbyhq.com/decagon"],
    ["Delinea","Cybersecurity","https://jobs.ashbyhq.com/delinea"],
    ["Descope","Cybersecurity","https://job-boards.greenhouse.io/descope"],
    ["DISCO","Business Software","https://www.csdisco.com/careers"],
    ["DoorDash","Marketplaces","https://job-boards.greenhouse.io/doordashusa"],
    ["Droxi","Healthcare Tech","https://droxi.com/careers/"],
    ["Earnix","Financial Tech","https://earnix.com/our-story/careers/"],
    ["Eleos Health","Healthcare Tech","https://job-boards.eu.greenhouse.io/eleoshealth"],
    ["EliseAI","AI","https://jobs.ashbyhq.com/EliseAI"],
    ["Endor Labs","Cybersecurity","https://job-boards.greenhouse.io/endorlabs"],
    ["Everlane","Marketplaces","https://job-boards.greenhouse.io/everlane"],
    ["Everpure","Cloud & Data","https://job-boards.greenhouse.io/purestorage"],
    ["Flowhub","Business Software","https://jobs.ashbyhq.com/flowhub"],
    ["Force Factor","Marketplaces","https://forcefactor.com/pages/job-openings"],
    ["G-P","HR & Recruiting","https://job-boards.greenhouse.io/globalizationpartners"],
    ["Gartner","Professional Services","https://jobs.gartner.com/"],
    ["Geordie AI","Cybersecurity","https://jobs.ashbyhq.com/geordieai"],
    ["Glia","Business Software","https://jobs.ashbyhq.com/glia"],
    ["Google","Cloud & Data","https://www.google.com/about/careers/applications/jobs/results/"],
    ["Great Gray Group","Financial Tech","https://jobs.lever.co/great-gray-group"],
    ["groundcover","Cloud & Data","https://www.groundcover.com/careers"],
    ["Guardsquare","Cybersecurity","https://job-boards.greenhouse.io/guardsquare"],
    ["Harvey","AI","https://jobs.ashbyhq.com/harvey"],
    ["IANS","Business Software","https://job-boards.greenhouse.io/ians"],
    ["iCOUNTER","Cybersecurity","https://jobs.ashbyhq.com/icounter"],
    ["IDC","Professional Services","https://www.idc.com/about/careers/"],
    ["incident.io","Developer Tools","https://jobs.ashbyhq.com/incident"],
    ["InvoiceCloud","Business Software","https://invoicecloud.net/careers"],
    ["Ketryx","Healthcare Tech","https://job-boards.greenhouse.io/ketryx"],
    ["Laminar","Industrial Tech","https://jobs.lever.co/runlaminar"],
    ["Later","Business Software","https://job-boards.greenhouse.io/later"],
    ["Liberate AI","AI","https://jobs.ashbyhq.com/liberateai"],
    ["LinkSquares","Business Software","https://job-boards.greenhouse.io/linksquareslinkedin"],
    ["Liquibase","Developer Tools","https://www.liquibase.com/company/careers"],
    ["Logz.io","Cloud & Data","https://jobs.lever.co/logz"],
    ["MacroCycle Technologies","Industrial Tech","https://jobs.polymer.co/macrocycle-technologies"],
    ["Mendix","Developer Tools","https://jobs.lever.co/mendix"],
    ["MinIO","Cloud & Data","https://job-boards.greenhouse.io/minio"],
    ["Mira Mace","Healthcare Tech","https://jobs.ashbyhq.com/miramace"],
    ["Nametag","Cybersecurity","https://job-boards.greenhouse.io/nametag"],
    ["Nasuni","Cloud & Data","https://www.nasuni.com/about-us/careers/open-positions/"],
    ["NeuraFlash","Business Software","https://job-boards.greenhouse.io/neuraflash"],
    ["Newton Research","Business Software","https://job-boards.greenhouse.io/newtonresearch"],
    ["Nexthink","Business Software","https://jobs.smartrecruiters.com/Nexthink"],
    ["NinjaOne","Business Software","https://job-boards.greenhouse.io/ninjaone"],
    ["OfficeSpace Software","Business Software","https://job-boards.greenhouse.io/officespacesoftware"],
    ["Okta","Cybersecurity","https://www.okta.com/company/careers/"],
    ["OneStream","Business Software","https://job-boards.greenhouse.io/onestream"],
    ["OpenGov","Business Software","https://jobs.ashbyhq.com/opengov"],
    ["OpenTable","Marketplaces","https://job-boards.greenhouse.io/opentable"],
    ["Overwatch Data","AI","https://job-boards.greenhouse.io/overwatch"],
    ["Paperless Parts","Industrial Tech","https://job-boards.greenhouse.io/paperlessparts"],
    ["Perk","Business Software","https://jobs.ashbyhq.com/Perk"],
    ["Planhat","Business Software","https://jobs.ashbyhq.com/planhat"],
    ["PointFive","Cloud & Data","https://jobs.ashbyhq.com/pointfive"],
    ["Pointr","Business Software","https://jobs.ashbyhq.com/pointr"],
    ["Port","Developer Tools","https://www.port.io/careers"],
    ["Posh AI","AI","https://jobs.ashbyhq.com/posh-ai"],
    ["Profound","AI","https://jobs.ashbyhq.com/Profound"],
    ["Protex AI","Industrial Tech","https://jobs.ashbyhq.com/Protex%20AI"],
    ["Proton.ai","Business Software","https://job-boards.greenhouse.io/protonai"],
    ["Ramp","Financial Tech","https://jobs.ashbyhq.com/ramp"],
    ["Recorded Future","Cybersecurity","https://job-boards.greenhouse.io/recordedfuture"],
    ["Refractal","Cybersecurity","https://jobs.ashbyhq.com/refractal"],
    ["Relay","Financial Tech","https://jobs.ashbyhq.com/relayfi"],
    ["RELEX Solutions","Business Software","https://www.relexsolutions.com/careers/jobs/"],
    ["Resupply","Marketplaces","https://resupply.breezy.hr/"],
    ["Salesforce","Business Software","https://salesforce.wd12.myworkdayjobs.com/External_Career_Site"],
    ["Sama","Professional Services","https://apply.workable.com/sama/"],
    ["SAP","Business Software","https://www.sap.com/about/careers.html"],
    ["ServiceNow","Business Software","https://careers.servicenow.com/"],
    ["SHI","Professional Services","https://shi.wd12.myworkdayjobs.com/shicareers"],
    ["Similarweb","Cloud & Data","https://job-boards.greenhouse.io/similarweb"],
    ["Skedda","Business Software","https://job-boards.greenhouse.io/skedda"],
    ["Skillsoft","Business Software","https://www.skillsoft.com/about/careers"],
    ["SmartBear","Developer Tools","https://job-boards.greenhouse.io/smartbear"],
    ["Spacelift","Developer Tools","https://careers.spacelift.io/jobs"],
    ["SpaceX (Starlink)","Industrial Tech","https://www.spacex.com/careers/jobs/"],
    ["Standard Bots","Industrial Tech","https://jobs.ashbyhq.com/StandardBots"],
    ["Steer","Business Software","https://job-boards.greenhouse.io/steercrm"],
    ["Subconscious","AI","https://www.subconscious.dev/careers"],
    ["Summize","Business Software","https://careers.summize.com/jobs"],
    ["TENEX.AI","Cybersecurity","https://jobs.ashbyhq.com/tenex"],
    ["Tenstorrent","Industrial Tech","https://job-boards.greenhouse.io/tenstorrent"],
    ["Tines","Cybersecurity","https://job-boards.greenhouse.io/tines"],
    ["Toast","Business Software","https://careers.toasttab.com/"],
    ["Tomorrow.io","Business Software","https://job-boards.greenhouse.io/tomorrow"],
    ["Topsort","Advertising & Marketing","https://job-boards.greenhouse.io/topsort"],
    ["Tusker","Professional Services","https://jobs.lever.co/tusker"],
    ["Tutor Intelligence","Industrial Tech","https://jobs.ashbyhq.com/tutor-intelligence"],
    ["Unframe","AI","https://job-boards.eu.greenhouse.io/unframe"],
    ["UpGuard","Cybersecurity","https://jobs.ashbyhq.com/upguard"],
    ["vCluster Labs","Developer Tools","https://jobs.ashbyhq.com/vClusterLabs"],
    ["Veracode","Cybersecurity","https://job-boards.greenhouse.io/veracode"],
    ["Waters","Healthcare Tech","https://www.waters.com/nextgen/en/about-waters/careers.html"],
    ["WRITER","AI","https://jobs.ashbyhq.com/WRITER"],
    ["Xapien","AI","https://jobs.ashbyhq.com/xapien"],
    ["Zoomlogi","Industrial Tech","https://jobs.ashbyhq.com/zoomlogi"],
    ["Zuora","Business Software","https://www.zuora.com/careers-search-jobs/"]
  ];

  function httpsUrl(value) {
    try {
      const url = new URL(value);
      if (url.protocol === 'https:' && !url.username && !url.password && !url.port) return url;
    } catch {}
    return null;
  }

  function recruitingBoard(value) {
    const url = httpsUrl(value);
    if (!url) return '';
    const { hostname, origin, pathname, searchParams } = url;
    const [first, second, third] = pathname.split('/').filter(Boolean);
    if (/^(?:(?:job-)?boards\.|boards-api\.)?(?:eu\.)?greenhouse\.io$/.test(hostname)) {
      const slug = first === 'embed' ? searchParams.get('for') : first;
      const region = hostname.includes('.eu.') ? '.eu' : '';
      if (slug && /^[a-z0-9_-]+$/i.test(slug)) return 'https://job-boards' + region + '.greenhouse.io/' + slug;
    }
    if (first && (['jobs.ashbyhq.com', 'jobs.lever.co', 'jobs.eu.lever.co', 'jobs.smartrecruiters.com',
      'jobs.polymer.co'].includes(hostname) || hostname.endsWith('.myworkdayjobs.com'))) return origin + '/' + first;
    if (hostname === 'apply.workable.com' && first && first !== 'j') return origin + '/' + first + '/';
    if (/\.(?:breezy\.hr|recruitee\.com)$/.test(hostname)) return origin + '/';
    if (hostname === 'www.comeet.com' && first === 'jobs' && second && third) return origin + '/jobs/' + second + '/' + third;
    return '';
  }

  function incomingCompanies(jobs) {
    const known = new Set(curated.flatMap(([name, , , aliases = []]) => [name, ...aliases]));
    const grouped = new Map();
    for (const job of jobs) {
      if (!job.company || !httpsUrl(job.applyUrl) || known.has(job.company)) continue;
      const set = grouped.get(job.company) || [];
      set.push(job);
      grouped.set(job.company, set);
    }
    return grouped;
  }

  function rows(jobs, generated = {}) {
    const discovered = [...incomingCompanies(jobs)].map(([name, entries]) => {
      const careers = entries.map(job => httpsUrl(job.careersUrl)?.href).find(Boolean)
        || (Object.hasOwn(generated, name) && generated[name]) || entries.map(job => recruitingBoard(job.applyUrl)).find(Boolean) || '';
      const category = entries.map(job => job.companyIndustry).find(value => typeof value === 'string' && value.trim()) || '';
      return [name, category, careers, [], entries.find(job => job.logo)?.logo];
    });
    return [...curated, ...discovered].sort(([a], [b]) => a.localeCompare(b));
  }

  return { httpsUrl, recruitingBoard, incomingCompanies, rows };
})();

if (typeof module !== 'undefined') module.exports = companyDirectory;
