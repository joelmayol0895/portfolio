import Proj1 from '@/assets/images/1.webp'
import Proj2 from '@/assets/images/2.webp'
import Proj3 from '@/assets/images/3.webp'
import Proj4 from '@/assets/images/4.webp'
import Proj5 from '@/assets/images/5.webp'
import Proj6 from '@/assets/images/6.webp'
import Proj7 from '@/assets/images/7.webp'
import Proj8 from '@/assets/images/8.webp'
import Proj9 from '@/assets/images/9.webp'
import Proj10 from '@/assets/images/10.webp'
import Proj11 from '@/assets/images/11.webp'
import Proj12 from '@/assets/images/12.webp'
import Proj13 from '@/assets/images/13.webp'
import Proj14 from '@/assets/images/14.webp'
import Proj15 from '@/assets/images/15.webp'
import Proj16 from '@/assets/images/16.webp'
import Proj17 from '@/assets/images/17.webp'
import Proj18 from '@/assets/images/18.webp'
import Proj19 from '@/assets/images/19.webp'
import Proj20 from '@/assets/images/20.webp'
import Proj21 from '@/assets/images/21.webp'
import Proj22 from '@/assets/images/22.webp'

import OgisBrdge from '@/assets/images/ogis-brdge.webp'
import Eisync from '@/assets/images/eisync.webp'
import OgisOculus from '@/assets/images/ogis-oculus.webp'
import OgisPhilippines from '@/assets/images/ogis-phil.webp'
import FasttrackSolutions from '@/assets/images/fasttrack.webp'
import FitAcademy from '@/assets/images/fitacademy.webp'
import FasttrackDataSolutionsPh from '@/assets/images/fds-ph.webp'
import FasttrackDataSolutionsSg from '@/assets/images/fds-sg.webp'
import FasttrackManagedServices from '@/assets/images/fms.webp'
import Smartbooks from '@/assets/images/smartbooks.webp'
import CloudTechErp from '@/assets/images/cloudtech.webp'
import CloudTechErpSg from '@/assets/images/cloudtech-sg.webp'
import CloudTechStaging from '@/assets/images/cloudtech-stg.webp'
import SmartbooksStaging from '@/assets/images/smartbooks-stg.webp'

const ProjData = [
    {
        id: 1,
        img: Proj1,
        alt: "First Choice Dental",
        url: "http://www.firstchoicedentalco.com/",
    },
    {
        id: 2,
        img: Proj2,
        alt: "Trinity School of Nursing",
        url: "http://www.trinityschoolofnursing.org/",
    },
    {
        id: 3,
        img: Proj3,
        alt: "Chicago Health, Inc.",
        url: "http://www.chicagohealthinc.com/",
    },
    {
        id: 4,
        img: Proj4,
        alt: "AA Automotive",
        url: "http://www.aasalesrepair.com/",
        available: false,
    },
    {
        id: 5,
        img: Proj5,
        alt: "Rena Consulting",
        url: "https://www.renaconsulting.net/",
        available: false,
    },
    {
        id: 6,
        img: Proj6,
        alt: "Socal Private Security",
        url: "https://www.socalpss.com/",
    },
    {
        id: 7,
        img: Proj7,
        alt: "StatCare Staffing",
        url: "http://www.statcarestaffingpllc.com/",
        available: false,
    },
    {
        id: 8,
        img: Proj8,
        alt: "Humble Hearts",
        url: "http://www.humbleheartshcs.com/#",
        available: false,
    },
    {
        id: 9,
        img: Proj9,
        alt: "Prominent Taxi",
        url: "https://www.prominenttaxi.com/",
    },
    {
        id: 10,
        img: Proj10,
        alt: "BV&R Commodities Corp.",
        url: "https://www.bvr.com.ph/",
    },
    {
        id: 11,
        img: Proj11,
        alt: "Next Level Engineering and Contruction Services",
        url: "https://www.nextleveleng.net/",
    },
    {
        id: 12,
        img: Proj12,
        alt: "K&K Herbal Teas and Pies",
        url: "https://www.kkpiesandherbalteas.com/",
    },
    {
        id: 13,
        img: Proj13,
        alt: "Backyard Bears Day School",
        url: "http://www.backyardbearsdayschool-va.com/",
    },
    {
        id: 14,
        img: Proj14,
        alt: "Management West",
        url: "http://www.mgmtwest.com/",
    },
    {
        id: 15,
        img: Proj15,
        alt: "Absolute Joy Home Care",
        url: "https://www.absolutejoyhomecare.com/",
    },
    {
        id: 16,
        img: Proj16,
        alt: "Iserve Healthcare",
        url: "https://www.iservehealthcare.com/",
    },
    {
        id: 17,
        img: Proj17,
        alt: "Allure",
        url: "https://www.allureprofessionalcleaning.com/",
    },
    {
        id: 18,
        img: Proj18,
        alt: "Mevlon Home Care",
        url: "https://www.mevlonhomecare.com/",
    },
    {
        id: 19,
        img: Proj19,
        alt: "Compassion Home Health Care LLC",
        url: "https://compassionhomehealthcare.com/",
    },
    {
        id: 20,
        img: Proj20,
        alt: "Absolute Home Healthcare",
        url: "https://www.absolutehealthcareinc.com/",
    },
    {
        id: 21,
        img: Proj21,
        alt: "Golden Age",
        url: "https://www.goldenagecarehomeagency.com/",
        available: false,
    },
    {
        id: 22,
        img: Proj22,
        alt: "Care from the Heart Inc.",
        url: "https://www.carefromtheheartinc.com/",
        
    }
];
  
const developedRole = 'Personally developed';
const managedRole = 'Managed';

export const customThemeProjects = ProjData.map(({ alt, img, url, available }) => ({
  name: alt,
  img,
  url,
  available,
  role: developedRole,
  stack: 'WordPress · Custom theme',
})).sort((a, b) => Number(a.available === false) - Number(b.available === false));
const wordpressProjects = [
  { name: 'OGIS Brdge', url: 'https://ogis-brdge.com/', img: OgisBrdge, role: developedRole, featured: true },
  { name: 'OGIS EISync', url: 'https://ogis-eisync.com/', img: Eisync, role: developedRole, featured: true },
  { name: 'OGIS Oculus', url: 'https://ogis-oculus.com/', img: OgisOculus, role: developedRole, featured: true },
  { name: 'OGIS Philippines', url: 'https://ogisphilippines.com', img: OgisPhilippines, role: managedRole },
  { name: 'Fasttrack Solutions', url: 'https://fasttrackph.com', img: FasttrackSolutions, role: managedRole },
  { name: 'FIT Academy', url: 'https://fitacademy.ph', img: FitAcademy, role: managedRole },
  { name: 'Fasttrack Data Solutions PH', url: 'https://fasttrackdatasolutions.ph', img: FasttrackDataSolutionsPh, role: managedRole },
  { name: 'Fasttrack Data Solutions SG', url: 'https://fasttrackdatasolutions.sg', img: FasttrackDataSolutionsSg, role: managedRole },
  { name: 'Fasttrack Managed Services', url: 'https://fasttrackmanagedservices.com', img: FasttrackManagedServices, role: managedRole },
  { name: 'Smartbooks', url: 'https://smartbooks.com.ph', img: Smartbooks, role: managedRole },
  { name: 'CloudTech ERP', url: 'https://cloudtecherp.com', img: CloudTechErp, role: managedRole, stack: 'WordPress · Elementor' },
  { name: 'CloudTech ERP SG', url: 'https://cloudtecherp.sg', img: CloudTechErpSg, role: managedRole, stack: 'WordPress · Elementor' },
  { name: 'CloudTech ERP - Staging', url: 'https://ct2026.fasttrackdatasolutions.ph/', img: CloudTechStaging, role: developedRole },
  { name: 'Smartbooks -Staging', url: 'https://smartbooks.fasttrackdatasolutions.ph/', img: SmartbooksStaging, role: developedRole },
].map(project => ({
  stack: 'WordPress · Divi · Custom child theme template',
  ...project,
}));

export const featuredProjects = wordpressProjects.filter(project => project.featured);
export const builtProjects = wordpressProjects.filter(project => project.role === developedRole);
export const managedProjects = wordpressProjects.filter(project => project.role === managedRole);
