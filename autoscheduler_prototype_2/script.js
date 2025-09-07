let scheduleData = [];
let unassignedData = [];
let recruiters = new Set();
let currentRun = 'run_20250907_113148';

// Embedded CSV data to avoid CORS issues
const embeddedScheduleCSV = `Type,Start Time,End Time,Room,Applicants,Recruiters
individual,09/11/2025 06:40 PM,09/11/2025 07:00 PM,G101,Devon Haapakoski,Alice
individual,09/11/2025 06:40 PM,09/11/2025 07:00 PM,G102,Shruthika Saravanakumar,Bob
individual,09/11/2025 06:40 PM,09/11/2025 07:00 PM,S201,Riley O'Connor,Carol
individual,09/11/2025 06:40 PM,09/11/2025 07:00 PM,S202,Julia Burant,David
individual,09/11/2025 06:40 PM,09/11/2025 07:00 PM,S203,Mostafa Elsanousi,Eve
individual,09/11/2025 06:40 PM,09/11/2025 07:00 PM,S204,Parth Bharadwaj,Frank
individual,09/11/2025 06:40 PM,09/11/2025 07:00 PM,R301,Adam Miladi,Grace
individual,09/11/2025 06:40 PM,09/11/2025 07:00 PM,R302,Arnav Gupta,Heidi
group,09/11/2025 07:00 PM,09/11/2025 07:40 PM,G101,Faith Pursley; Phillip Bagan; Louis Harris; Elisabeth Tershak; Parth Bharadwaj; Arya Patel; Joaquin Tuckett; Riley O'Connor,Alice; Carol; David; Eve
individual,09/11/2025 07:00 PM,09/11/2025 07:20 PM,G102,Leon Chen,Frank
individual,09/11/2025 07:00 PM,09/11/2025 07:20 PM,S201,Arushi Chintakayala,Grace
individual,09/11/2025 07:00 PM,09/11/2025 07:20 PM,S202,Kailyn Carmichael,Ivan
group,09/11/2025 07:00 PM,09/11/2025 07:40 PM,S203,Shruthika Saravanakumar; Kyle Bluhm; Dora Akouete; Adam Miladi; Evan Miller; Arnav Gupta; Alexander Nassif; Salma Amrani Joutei,Julia; Kevin; Linda; Mike
individual,09/11/2025 07:00 PM,09/11/2025 07:20 PM,S204,Gideon Lovern,Nancy
individual,09/11/2025 07:00 PM,09/11/2025 07:20 PM,R301,Rhea Rajmanna,Penny
individual,09/11/2025 07:00 PM,09/11/2025 07:20 PM,R302,Camden Bade,Sam
individual,09/11/2025 07:00 PM,09/11/2025 07:20 PM,R303,Ricardo Pastor,Vic
individual,09/11/2025 07:00 PM,09/11/2025 07:20 PM,R304,Roan Varghese,Yara
group,09/11/2025 07:20 PM,09/11/2025 08:00 PM,G101,Leon Chen; Camden Bade; Ricardo Pastor; Roan Varghese; Liam Albert; Gideon Lovern; Liam Bantasan; Kailyn Carmichael,Alice; Carol; David; Eve
group,09/11/2025 07:20 PM,09/11/2025 08:00 PM,G102,Arushi Chintakayala; Julia Burant; Matthew Palmer; Mostafa Elsanousi; Kyle Keppler; Devon Haapakoski; Rhea Rajmanna; Aaron Rein,Frank; Grace; Ivan; Julia
individual,09/11/2025 07:40 PM,09/11/2025 08:00 PM,G101,Faith Pursley,Alice
individual,09/11/2025 07:40 PM,09/11/2025 08:00 PM,G102,Phillip Bagan,Carol
individual,09/11/2025 07:40 PM,09/11/2025 08:00 PM,S201,Louis Harris,David
individual,09/11/2025 07:40 PM,09/11/2025 08:00 PM,S202,Elisabeth Tershak,Eve
individual,09/11/2025 07:40 PM,09/11/2025 08:00 PM,S203,Evan Miller,Frank
individual,09/11/2025 07:40 PM,09/11/2025 08:00 PM,S204,Joaquin Tuckett,Grace
individual,09/11/2025 07:40 PM,09/11/2025 08:00 PM,R301,Dora Akouete,Ivan
individual,09/11/2025 07:40 PM,09/11/2025 08:00 PM,R302,Arya Patel,Julia
individual,09/11/2025 07:40 PM,09/11/2025 08:00 PM,R303,Salma Amrani Joutei,Kevin
individual,09/11/2025 07:40 PM,09/11/2025 08:00 PM,R304,Alexander Nassif,Linda
individual,09/11/2025 07:40 PM,09/11/2025 08:00 PM,R305,Kyle Bluhm,Mike
individual,09/11/2025 08:00 PM,09/11/2025 08:20 PM,G101,Matthew Palmer,Alice
individual,09/11/2025 08:00 PM,09/11/2025 08:20 PM,G102,Liam Albert,Carol
individual,09/11/2025 08:00 PM,09/11/2025 08:20 PM,S201,Liam Bantasan,David
individual,09/11/2025 08:00 PM,09/11/2025 08:20 PM,S202,Aaron Rein,Eve
individual,09/11/2025 08:00 PM,09/11/2025 08:20 PM,S203,Kyle Keppler,Frank
group,09/12/2025 05:00 PM,09/12/2025 05:40 PM,G101,Ben schassler; Braxton McDaniel; Delara Bahrambeigui; Gregory Vine; Chris Lin; Luke D'Entremont; Alexis Hamilton; Arsheya Prasad,Alice; Bob; Carol; David
individual,09/12/2025 05:00 PM,09/12/2025 05:20 PM,G102,Esteban Yanez,Eve
individual,09/12/2025 05:00 PM,09/12/2025 05:20 PM,S201,Phoebe Budd,Frank
individual,09/12/2025 05:00 PM,09/12/2025 05:20 PM,S202,Micah Wissman,Grace
individual,09/12/2025 05:00 PM,09/12/2025 05:20 PM,S203,Javier Smith,Heidi
individual,09/12/2025 05:00 PM,09/12/2025 05:20 PM,S204,Tyler Campbell,Ivan
individual,09/12/2025 05:00 PM,09/12/2025 05:20 PM,R301,Dhruba Bhattacharjee,Julia
individual,09/12/2025 05:00 PM,09/12/2025 05:20 PM,R302,Raghav Bhati,Kevin
individual,09/12/2025 05:00 PM,09/12/2025 05:20 PM,R303,Aditeya Banerjee,Linda
group,09/12/2025 05:20 PM,09/12/2025 06:00 PM,G101,Esteban Yanez; Phoebe Budd; Micah Wissman; Aditeya Banerjee; Raghav Bhati; Javier Smith; Tyler Campbell; Dhruba Bhattacharjee,Alice; Bob; Carol; David
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,G101,Ben schassler,Alice
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,G102,Braxton McDaniel,Bob
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,S201,Delara Bahrambeigui,Carol
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,S202,Carlos de la Fuente Gonzalez,David
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,S203,Guinevere Vu,Eve
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,S204,Ryan Alberti,Frank
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,R301,Chris Lin,Grace
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,R302,Arsheya Prasad,Heidi
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,R303,Gregory Vine,Ivan
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,R304,Luke D'Entremont,Julia
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,R305,Navdeep Sangwan,Kevin
individual,09/12/2025 05:40 PM,09/12/2025 06:00 PM,R306,Alexis Hamilton,Linda
group,09/12/2025 06:00 PM,09/12/2025 06:40 PM,G101,Hannah Longfellow; Sebastian Pacheco; Roy Chen; Guinevere Vu; Carlos de la Fuente Gonzalez; Ryan Alberti; Navdeep Sangwan; Evan Thompson,Alice; Bob; Carol; David
individual,09/12/2025 06:40 PM,09/12/2025 07:00 PM,G101,Hannah Longfellow,Alice
individual,09/12/2025 06:40 PM,09/12/2025 07:00 PM,G102,Sebastian Pacheco,Bob
individual,09/12/2025 06:40 PM,09/12/2025 07:00 PM,S201,Roy Chen,Carol
individual,09/12/2025 06:40 PM,09/12/2025 07:00 PM,S202,Evan Thompson,David
individual,09/12/2025 07:40 PM,09/12/2025 08:00 PM,G101,Ameen Harandi,Alice
individual,09/12/2025 07:40 PM,09/12/2025 08:00 PM,G102,Victoria Barbera,Bob
individual,09/12/2025 07:40 PM,09/12/2025 08:00 PM,S201,Gabriel Chesney,David
individual,09/12/2025 07:40 PM,09/12/2025 08:00 PM,S202,Rafiel Cherenet,Eve
individual,09/12/2025 07:40 PM,09/12/2025 08:00 PM,S203,Jia Xi Lin,Grace
group,09/12/2025 08:00 PM,09/12/2025 08:40 PM,G101,Ameen Harandi; Robert Peacher; Victoria Barbera; Gabriel Chesney; Aadil Singh; Lambert Edigin; Jia Xi Lin; Rafiel Cherenet,Alice; Bob; David; Eve
individual,09/12/2025 08:40 PM,09/12/2025 09:00 PM,G101,Robert Peacher,Alice
individual,09/12/2025 08:40 PM,09/12/2025 09:00 PM,G102,Aadil Singh,Bob
individual,09/12/2025 08:40 PM,09/12/2025 09:00 PM,S201,Lambert Edigin,David
individual,09/13/2025 09:40 AM,09/13/2025 10:00 AM,G101,Ian Low,Alice
individual,09/13/2025 09:40 AM,09/13/2025 10:00 AM,G102,Alexander Ibacache,Bob
individual,09/13/2025 09:40 AM,09/13/2025 10:00 AM,S201,William Collins,Carol
group,09/13/2025 10:00 AM,09/13/2025 10:40 AM,G101,Tyler Burbano; Alex Morris; Caleb Winnings; Samhita Gupta; Akanksha Potluri; Ian Low; Alexander Ibacache; William Collins,Alice; Bob; Carol; David
individual,09/13/2025 10:00 AM,09/13/2025 10:20 AM,G102,Tyler Cambridge,Eve
individual,09/13/2025 10:00 AM,09/13/2025 10:20 AM,S201,Anya Kanodia,Frank
group,09/13/2025 10:20 AM,09/13/2025 11:00 AM,G101,Tyler Cambridge; Anya Kanodia,Alice; Bob; Carol; David
individual,09/13/2025 10:40 AM,09/13/2025 11:00 AM,G101,Tyler Burbano,Alice
individual,09/13/2025 10:40 AM,09/13/2025 11:00 AM,G102,Caleb Winnings,Bob
individual,09/13/2025 10:40 AM,09/13/2025 11:00 AM,S201,Alex Morris,Carol
individual,09/13/2025 10:40 AM,09/13/2025 11:00 AM,S202,Samhita Gupta,David
individual,09/13/2025 10:40 AM,09/13/2025 11:00 AM,S203,Akanksha Potluri,Eve
individual,09/13/2025 11:00 AM,09/13/2025 11:20 AM,G101,Dev Patel,Alice
group,09/13/2025 01:00 PM,09/13/2025 01:40 PM,G101,Ahmad Kutkut; Alex Clabault; Byron Millet; Christian Thompson; Achya Zobayer; Carter Hawkins; Britny Jiang; Dianne Barahona Bonilla,Alice; Bob; Carol; Eve
individual,09/13/2025 01:00 PM,09/13/2025 01:20 PM,G102,Michael Karam,Frank
individual,09/13/2025 01:00 PM,09/13/2025 01:20 PM,S201,Destiny Xia,Grace
individual,09/13/2025 01:00 PM,09/13/2025 01:20 PM,S202,Corey Ahl,Heidi
individual,09/13/2025 01:00 PM,09/13/2025 01:20 PM,S203,Caleb Boyer,Ivan
individual,09/13/2025 01:00 PM,09/13/2025 01:20 PM,S204,Divyasimha Talreja,Julia
individual,09/13/2025 01:00 PM,09/13/2025 01:20 PM,R301,Amelie Cohrssen,Kevin
individual,09/13/2025 01:00 PM,09/13/2025 01:20 PM,R302,Ryan Bentley,Linda
group,09/13/2025 01:20 PM,09/13/2025 02:00 PM,G101,Michael Karam; Destiny Xia; Divyasimha Talreja; Corey Ahl; Ryan Bentley; Amelie Cohrssen; Caleb Boyer; Rayan Charah,Alice; Bob; Carol; Eve
individual,09/13/2025 01:40 PM,09/13/2025 02:00 PM,G101,Ahmad Kutkut,Alice
individual,09/13/2025 01:40 PM,09/13/2025 02:00 PM,G102,Achya Zobayer,Bob
individual,09/13/2025 01:40 PM,09/13/2025 02:00 PM,S201,Carter Hawkins,Carol
individual,09/13/2025 01:40 PM,09/13/2025 02:00 PM,S202,Christian Thompson,Eve
individual,09/13/2025 01:40 PM,09/13/2025 02:00 PM,S203,Dianne Barahona Bonilla,Frank
individual,09/13/2025 01:40 PM,09/13/2025 02:00 PM,S204,Alex Clabault,Grace
individual,09/13/2025 01:40 PM,09/13/2025 02:00 PM,R301,Britny Jiang,Heidi
individual,09/13/2025 01:40 PM,09/13/2025 02:00 PM,R302,Byron Millet,Ivan
individual,09/13/2025 02:00 PM,09/13/2025 02:20 PM,G101,Rayan Charah,Alice
individual,09/13/2025 03:40 PM,09/13/2025 04:00 PM,G101,Aarav Ravikanti,Alice
individual,09/13/2025 03:40 PM,09/13/2025 04:00 PM,G102,Benjamin Smith,Bob
group,09/13/2025 04:00 PM,09/13/2025 04:40 PM,G101,Yen Le; Man Patel; Benjamin Smith; Destiny Cartagena; Norbert Asiedu; Aarav Ravikanti; Dylan Macey,Alice; Bob; Carol; Eve
individual,09/13/2025 04:40 PM,09/13/2025 05:00 PM,G101,Yen Le,Alice
individual,09/13/2025 04:40 PM,09/13/2025 05:00 PM,G102,Keya Sikotra,Bob
individual,09/13/2025 04:40 PM,09/13/2025 05:00 PM,S201,Dylan Macey,Carol
individual,09/13/2025 04:40 PM,09/13/2025 05:00 PM,S202,Destiny Cartagena,Eve
individual,09/13/2025 04:40 PM,09/13/2025 05:00 PM,S203,Sanjana Anem,Frank
individual,09/13/2025 04:40 PM,09/13/2025 05:00 PM,S204,Man Patel,Heidi
individual,09/13/2025 04:40 PM,09/13/2025 05:00 PM,R301,Norbert Asiedu,Ivan
group,09/13/2025 05:00 PM,09/13/2025 05:40 PM,G101,Michiel De Jong; Sofyan Elshaer; Alex Foster; Keya Sikotra; Julia Fliegelman; Ebadullah Hakim; Sanjana Anem; Ryan Williams,Bob; Carol; Eve; Frank
individual,09/13/2025 05:40 PM,09/13/2025 06:00 PM,G101,Michiel De Jong,Bob
individual,09/13/2025 05:40 PM,09/13/2025 06:00 PM,G102,Sofyan Elshaer,Carol
individual,09/13/2025 05:40 PM,09/13/2025 06:00 PM,S201,Julia Fliegelman,Eve
individual,09/13/2025 05:40 PM,09/13/2025 06:00 PM,S202,Ebadullah Hakim,Frank
individual,09/13/2025 05:40 PM,09/13/2025 06:00 PM,S203,Ryan Williams,Heidi
individual,09/13/2025 05:40 PM,09/13/2025 06:00 PM,S204,Alex Foster,Ivan
individual,09/14/2025 03:40 PM,09/14/2025 04:00 PM,G101,Christine Robinson,Alice
individual,09/14/2025 03:40 PM,09/14/2025 04:00 PM,G102,Tanner Bayly,Bob
group,09/14/2025 04:00 PM,09/14/2025 04:40 PM,G101,Raven Huerte; Matthew Scala; Kenneth Salmeron; Joel Layman-Wenger; Leigh Dubois; Christine Robinson; Tanner Bayly; Alexander Richards,Alice; Bob; Carol; David
individual,09/14/2025 04:40 PM,09/14/2025 05:00 PM,G101,Raven Huerte,Alice
individual,09/14/2025 04:40 PM,09/14/2025 05:00 PM,G102,Kenneth Salmeron,Bob
individual,09/14/2025 04:40 PM,09/14/2025 05:00 PM,S201,Alexander Richards,Carol
individual,09/14/2025 04:40 PM,09/14/2025 05:00 PM,S202,Joel Layman-Wenger,David
individual,09/14/2025 04:40 PM,09/14/2025 05:00 PM,S203,Matthew Scala,Frank
individual,09/14/2025 04:40 PM,09/14/2025 05:00 PM,S204,Leigh Dubois,Grace
individual,09/14/2025 07:40 PM,09/14/2025 08:00 PM,G101,Laksh Bharani,Alice
individual,09/14/2025 07:40 PM,09/14/2025 08:00 PM,G102,Mira Yeoh,Bob
individual,09/14/2025 07:40 PM,09/14/2025 08:00 PM,S201,Ryan Hornstein,David
individual,09/14/2025 07:40 PM,09/14/2025 08:00 PM,S202,Logan Sharp,Frank
individual,09/14/2025 07:40 PM,09/14/2025 08:00 PM,S203,Mi So Brownbridge,Grace
group,09/14/2025 08:00 PM,09/14/2025 08:40 PM,G101,Krish Sharma; Ryan Hornstein; Logan Sharp; Laksh Bharani; Borui Zhu; Lakshya Agarwal; Mi So Brownbridge; Mira Yeoh,Alice; Bob; David; Frank
individual,09/14/2025 08:40 PM,09/14/2025 09:00 PM,G101,Krish Sharma,Alice
individual,09/14/2025 08:40 PM,09/14/2025 09:00 PM,G102,Lakshya Agarwal,Bob
individual,09/14/2025 08:40 PM,09/14/2025 09:00 PM,S201,Borui Zhu,David
group,09/15/2025 05:00 PM,09/15/2025 05:40 PM,G101,Shuborno Zaman; Abhishek Hari; Sunjeet Nakkala; Malaysia Schaffer; Allie Cook; Vicky Ji; Lily Quach; Kevin Tieu,Alice; Bob; Carol; David
individual,09/15/2025 05:00 PM,09/15/2025 05:20 PM,G102,Zara Syeda,Eve
individual,09/15/2025 05:00 PM,09/15/2025 05:20 PM,S201,Ishita Punna,Frank
individual,09/15/2025 05:00 PM,09/15/2025 05:20 PM,S202,Riva Jain,Grace
individual,09/15/2025 05:00 PM,09/15/2025 05:20 PM,S203,Anisha Pulla,Heidi
individual,09/15/2025 05:00 PM,09/15/2025 05:20 PM,S204,Alejandro Rios,Ivan
individual,09/15/2025 05:00 PM,09/15/2025 05:20 PM,R301,Rohan Bhadange,Julia
individual,09/15/2025 05:00 PM,09/15/2025 05:20 PM,R302,Hyunwoo Jeong,Kevin
individual,09/15/2025 05:00 PM,09/15/2025 05:20 PM,R303,Komal Tummala,Linda
group,09/15/2025 05:20 PM,09/15/2025 06:00 PM,G101,Zara Syeda; Hyunwoo Jeong; Ishita Punna; Rohan Bhadange; Riva Jain; Anisha Pulla; Alejandro Rios; Komal Tummala,Alice; Bob; Carol; David
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,G101,Shuborno Zaman,Alice
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,G102,Rahul Jadhav,Bob
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,S201,Haaris Mallick,Carol
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,S202,Chunyang Song,David
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,S203,Abhishek Hari,Eve
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,S204,Shelby Owed,Frank
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,R301,Sunjeet Nakkala,Grace
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,R302,Vicky Ji,Heidi
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,R303,Kevin Tieu,Ivan
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,R304,Malaysia Schaffer,Julia
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,R305,Lily Quach,Kevin
individual,09/15/2025 05:40 PM,09/15/2025 06:00 PM,R306,Allie Cook,Linda
group,09/15/2025 06:00 PM,09/15/2025 06:40 PM,G101,Britt McCall; Rahul Jadhav; Owen Stuckman; Timothy James Nickerson; Haaris Mallick; Mason Smith; Shelby Owed; Chunyang Song,Alice; Bob; Carol; David
individual,09/15/2025 06:00 PM,09/15/2025 06:20 PM,G102,Tanush Mukherjee,Eve
individual,09/15/2025 06:00 PM,09/15/2025 06:20 PM,S201,Ashley Marken,Frank
individual,09/15/2025 06:00 PM,09/15/2025 06:20 PM,S202,Jackson Carey,Grace
individual,09/15/2025 06:00 PM,09/15/2025 06:20 PM,S203,Ibrahim Seshan,Heidi
individual,09/15/2025 06:00 PM,09/15/2025 06:20 PM,S204,Connor Kim,Ivan
individual,09/15/2025 06:00 PM,09/15/2025 06:20 PM,R301,Molly Smallwood,Julia
individual,09/15/2025 06:00 PM,09/15/2025 06:20 PM,R302,Tu Linh Nguyen,Kevin
individual,09/15/2025 06:00 PM,09/15/2025 06:20 PM,R303,Shiva Pochampally,Linda
group,09/15/2025 06:20 PM,09/15/2025 07:00 PM,G101,Tanush Mukherjee; Tu Linh Nguyen; Ashley Marken; Ibrahim Seshan; Shiva Pochampally; Molly Smallwood; Connor Kim; Jackson Carey,Alice; Bob; Carol; David
individual,09/15/2025 06:40 PM,09/15/2025 07:00 PM,G101,Britt McCall,Alice
individual,09/15/2025 06:40 PM,09/15/2025 07:00 PM,G102,Owen Stuckman,Bob
individual,09/15/2025 06:40 PM,09/15/2025 07:00 PM,S201,Timothy James Nickerson,Carol
individual,09/15/2025 06:40 PM,09/15/2025 07:00 PM,S202,Mason Smith,David`;

const embeddedUnscheduledCSV = `Applicant ID,Name,Email,Teams Interested,Has Group,Has Individual
dpatel344@vt.edu,Dev Patel,dpatel344@vt.edu,"Astra: NASA Micro-G NExT, Juvo: RESNA Student Design Challenge, Infinitum: Microsoft Imagine Cup, Terra: ASME Student Design Competition",No,Yes`;

document.addEventListener('DOMContentLoaded', function() {
    loadData();
    setupButtons();
    initializeCalendar();
});

function loadData(runDir = currentRun) {
    console.log('Loading embedded data for run:', runDir);

    // Parse embedded schedule CSV
    Papa.parse(embeddedScheduleCSV, {
        header: true,
        complete: function(results) {
            scheduleData = results.data;
            console.log('Schedule data loaded:', scheduleData.length, 'rows');
            console.log('Sample row:', scheduleData[0]);
            processScheduleData();
            updateCalendar(); // Update calendar after data loads
        }
    });

    // Parse embedded unassigned CSV
    Papa.parse(embeddedUnscheduledCSV, {
        header: true,
        complete: function(results) {
            unassignedData = results.data;
            console.log('Unassigned data loaded:', unassignedData.length, 'rows');
            displayUnassigned();
        }
    });
}

function loadCSV(url, callback) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                callback(xhr.responseText);
            } else {
                console.error('Error loading CSV:', url, xhr.status);
            }
        }
    };
    xhr.send();
}

function processScheduleData() {
    scheduleData.forEach(row => {
        if (row.Recruiters) {
            row.Recruiters.split('; ').forEach(recruiter => {
                recruiters.add(recruiter.trim());
            });
        }
    });
    populateRecruiterSelect();
}

function populateRecruiterSelect() {
    const select = document.getElementById('recruiterSelect');
    select.innerHTML = ''; // Clear existing options
    // Add "All Recruiters" option
    const allOption = document.createElement('option');
    allOption.value = '';
    allOption.textContent = 'All Recruiters';
    select.appendChild(allOption);

    recruiters.forEach(recruiter => {
        const option = document.createElement('option');
        option.value = recruiter;
        option.textContent = recruiter;
        select.appendChild(option);
    });
    console.log('Recruiter select populated with', recruiters.size + 1, 'options');
}

function displayUnassigned() {
    const list = document.getElementById('unassignedList');
    list.innerHTML = '';
    unassignedData.forEach(applicant => {
        const div = document.createElement('div');
        div.textContent = `${applicant.Name} (${applicant.Email}) - Teams: ${applicant['Teams Interested']}`;
        list.appendChild(div);
    });
}

function setupButtons() {
    document.getElementById('scheduleNew').addEventListener('click', scheduleNew);
    document.getElementById('importData').addEventListener('click', importData);
    document.getElementById('exportData').addEventListener('click', exportData);
    document.getElementById('loadRun').addEventListener('click', loadRun);
    document.getElementById('recruiterSelect').addEventListener('change', updateCalendar);
}

function scheduleNew() {
    alert('To schedule a new run, execute: python improved_autoscheduler.py in the terminal.');
}

function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';
    input.multiple = true;
    input.onchange = function(e) {
        const files = e.target.files;
        for (let file of files) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const csv = event.target.result;
                // For simplicity, assume files are named appropriately
                if (file.name.includes('applicant')) {
                    // Save to inputs/applicant_information.csv
                    console.log('Would save applicant data');
                } else if (file.name.includes('recruiter')) {
                    console.log('Would save recruiter data');
                } else if (file.name.includes('room')) {
                    console.log('Would save room data');
                }
                alert(`Imported ${file.name}`);
            };
            reader.readAsText(file);
        }
    };
    input.click();
}

function exportData() {
    if (scheduleData.length === 0) {
        alert('No data to export. Please load a run first.');
        return;
    }
    const csv = Papa.unparse(scheduleData);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'schedule_export.csv';
    a.click();
    URL.revokeObjectURL(url);
}

function loadRun() {
    const selectedRun = document.getElementById('loadRunSelect').value;
    if (selectedRun) {
        currentRun = selectedRun;
        recruiters.clear();
        document.getElementById('recruiterSelect').innerHTML = '';
        loadData(); // Reload embedded data
        alert(`Loaded run: ${selectedRun}`);
    } else {
        alert('Please select a run to load.');
    }
}

function parseDate(dateStr) {
    // Parse "MM/DD/YYYY HH:MM AM/PM" format
    const parsed = moment(dateStr, 'MM/DD/YYYY hh:mm A');
    if (parsed.isValid()) {
        return parsed.toDate();
    } else {
        console.error('Failed to parse date:', dateStr);
        // Fallback: try to parse manually
        const parts = dateStr.split(' ');
        if (parts.length === 3) {
            const dateParts = parts[0].split('/');
            const timeParts = parts[1].split(':');
            const ampm = parts[2];
            if (dateParts.length === 3 && timeParts.length === 2) {
                let hour = parseInt(timeParts[0]);
                const minute = parseInt(timeParts[1]);
                if (ampm.toLowerCase() === 'pm' && hour !== 12) hour += 12;
                if (ampm.toLowerCase() === 'am' && hour === 12) hour = 0;
                return new Date(parseInt(dateParts[2]), parseInt(dateParts[0]) - 1, parseInt(dateParts[1]), hour, minute);
            }
        }
        return new Date(NaN); // Invalid date
    }
}

function initializeCalendar() {
    const calendarEl = document.getElementById('calendar');
    if (!calendarEl) {
        console.error('Calendar element not found');
        return;
    }

    try {
        const calendar = new FullCalendar.Calendar(calendarEl, {
            initialView: 'timeGridWeek',
            initialDate: '2025-09-11', // Focus on scheduled period
            headerToolbar: {
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,timeGridWeek,timeGridDay'
            },
            events: []
        });
        calendar.render();
        window.calendar = calendar;
        console.log('Calendar initialized successfully');
        console.log('Calendar methods available:', typeof calendar.removeAllEvents, typeof calendar.addEvents);
    } catch (error) {
        console.error('Error initializing calendar:', error);
    }
}

function updateCalendar() {
    if (!window.calendar) {
        console.error('Calendar not initialized');
        return;
    }

    const selectedRecruiter = document.getElementById('recruiterSelect').value;
    const events = [];

    console.log('Updating calendar for recruiter:', selectedRecruiter || 'All');

    scheduleData.forEach((row, index) => {
        if (row.Type && row['Start Time'] && row['End Time']) {
            const recruitersList = row.Recruiters ? row.Recruiters.split('; ').map(r => r.trim()) : [];
            if (!selectedRecruiter || recruitersList.includes(selectedRecruiter)) {
                const start = parseDate(row['Start Time']);
                const end = parseDate(row['End Time']);
                if (isNaN(start.getTime()) || isNaN(end.getTime())) {
                    console.error('Invalid date for row', index, row['Start Time'], row['End Time']);
                } else {
                    events.push({
                        title: `${row.Type} - ${row.Applicants}`,
                        start: start,
                        end: end,
                        extendedProps: {
                            room: row.Room,
                            recruiters: row.Recruiters
                        }
                    });
                }
            }
        }
    });

    console.log('Adding', events.length, 'events to calendar');

    try {
        // Clear existing events
        if (typeof window.calendar.removeAllEvents === 'function') {
            window.calendar.removeAllEvents();
        } else {
            console.warn('removeAllEvents not available, using getEvents');
            window.calendar.getEvents().forEach(event => event.remove());
        }

        // Add new events
        if (typeof window.calendar.addEvents === 'function') {
            window.calendar.addEvents(events);
        } else if (typeof window.calendar.addEventSource === 'function') {
            window.calendar.addEventSource(events);
        } else {
            console.error('No method available to add events');
        }
    } catch (error) {
        console.error('Error updating calendar:', error);
    }
}
