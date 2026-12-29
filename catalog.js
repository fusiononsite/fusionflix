// Public catalogue, 29 December 2026. YouTube IDs also identify the locally saved thumbnails.
const categories=['Film breakdowns','Filmmaking','Writing','AI & editing','Film Skool','Short films','Shorts']
const catalog = `wyQ68WP4XJc|0|8:12|How Rajamouli Creates Magic Behind the VFX
oiI-Q0GlJi0|0|8:57|What Makes a Bhansali Film Look So Extraordinary?
iRt4qNdVoRA|0|3:43|Love & War Trailer Breakdown
CwsPWDG6pTA|0|10:04|Is Ramayana the Most Ambitious Film Ever Made?
AfWS_y-tank|4|5:50|Choosing the Right Frame Rate
veP9KjStATQ|4|5:47|The Exposure Triangle
K8JFFmbgZSs|4|5:01|Inside a Camera
Opa9x6f4_M4|4|7:07|What Is Filmmaking?
pFfIg-BDot8|0|8:57|The Bhansali Method
3Uf8pDj3L38|5|12:38|I’m Here
SQe3UqAiS8M|1|0:58|I’m Here — Official Trailer
sh8G8iqzwgQ|2|8:11|The Anatomy of a Screenplay
VQBEUUNgj-M|1|10:51|How Films Are Made, Step by Step
QR5Lx5jCgkk|0|12:11|A Filmmaker Asked Me to Review His Short Film
1rqnefW-2gY|1|23:44|42 Composition Secrets for Photographers
acS-Bw_kLm0|0|9:15|How Hanuman Ansh Surpassed Big-Budget Films
B21NkyQZhnE|0|8:23|How Aditya Dhar Makes War Feel Real
JNA9xEbPQV4|1|6:54|The Psychology of Movie Marketing
eqpMJNlXIDk|2|6:27|Why Good Scripts Get Rejected
FnvRHaSemKg|1|7:20|Want to Become a Film Director?
9u_6xI0OkqY|1|6:00|Make Your First Short Film on a ₹0 Budget
iCFw7ST_vOI|2|5:42|The Psychology of Viral Movie Trailers
-RIpt-ItI5o|3|4:06|Director vs Editor — Who Makes the Movie?
USjN9eaekM4|0|8:02|The Filmmaking Behind The Wonderfools
s0cJkUGYkz4|0|4:45|Why Christopher Nolan Chose The Odyssey
lNUhPxwLf6g|0|6:27|Why Bollywood Feels Cheap
aGmC5nzrQ-o|3|7:55|The AI Prompt That Saves Me 20 Hours a Week
P-E1TfTrBxE|1|10:51|The Complete Filmmaking Process
7UsK88-fAwY|3|6:53|What to Learn Before AI Replaces You
reyf6IA91F4|2|1:54|Why It’s Hard to Think Deeply
9sx2JLAY_IQ|0|6:58|How Christopher Nolan Holds Your Attention
jItujZyVahw|1|4:31|The Camera Angle Mistake Every Filmmaker Makes
oLOpmv1xPmU|1|23:50|42 Ways to Compose a Better Shot
gHaJMvJOTEk|1|6:50|Four Days, Zero Budget — Making a Short Film
H3AFO2SKVv0|5|4:03|Poorva Patra
_7WGRftAeCY|3|3:11|Inside My AI Filmmaking Workflow
twgmoYbBwDw|3|2:29|Dream Bound — Official Trailer
xVGqojuvUM4|3|16:49|Creating a Realistic AI Voice`.split('\n').map(row=>row.split('|'))
const shorts=`h0fts3by9M4|4 Movie Marketing Rules
gISJVOwQVI0|The Dark Side of Movie Marketing
n_yeORUWWhc|How RRR Conquered the Oscars
2OVSNCMSr3k|3 Ways to Shoot Like Bhansali
Aom5ayTqeoQ|The Baahubali Cliffhanger
Q8YBaqohh7o|Movement Inside Stillness
ithAJGi3zmI|Why Movies Pay Meme Pages
Vj-USt_M64k|Bhansali’s 20,000 Mirrors
qxZV55azStQ|Ramayan Music Rights
CK0GZAnmQkw|The Three Planes of a Shot
hTeb8SX7K-Q|Marketing Avengers Endgame
qxVs-qbwM0k|The Whites of Gangubai
uY6OhObkFcM|Why Bhansali Avoids Coverage
EKb6Y73ZoWw|A Thousand Dancers and One Diya
nsE-Xwb-I2A|Why Big Budgets Fail
AbdX1JIBwPg|A Box Office Surprise
YK0UHUGTG5Y|Marketing on a Zero Budget
Ykf9gjfW8HA|Zero VFX vs Adipurush
YjW_vxTG06g|Rajamouli vs Hollywood
6IbG1Mf0VJc|Shooting Hanuman Ansh in 22 Days
8Lrmc9v1Shg|Breaking Down the RRR Tiger Leap
p2tcvWlzLrw|The Doctor Behind the Film
J6yL93_KvIU|Pre-editing RRR
s1fWQCawa30|The 10-Minute Emotion Formula
cFzNIyYkQww|Comic Book Framing in Cinema
03EV3kfkBwQ|How Rajamouli Creates Magic
1sfOvHJOeWk|What He Typed Next
KG5OAVP147E|I’m Here — Part 2
07pgk6fRQrs|I’m Here — Part 1
njPc-D-s7nU|Aditya Dhar’s Filmmaking
CHPbntB5888|I’m Here — Lighting on a Budget
VVrAMJUSWJE|I’m Here — Setting Up a Shot
MwMqd3d6b0Q|I’m Here — Vertical Trailer
0Y3mn12kOZA|How Movies Get Promoted
gf3TUnEPZfY|Aditya Dhar’s Cancelled Debut
ykzO0APjGhI|How Hanuman Ansh Found an Audience
KkYbMsZAqZQ|A Fly in the Fridge
R4KWaZtVKaE|Why Pauses Matter in Dialogue
ScrsLSs5ZDs|The 180° Rule
E6lFV-d1Qg4|An AI Production Team
htdfFpbWmIU|From Idea to Film
w4ZiEHKHnMs|Poorva Patra — Edit Timeline
IYzPJ8nr_Ow|Building a Reel Frame by Frame
da4cTEZaLxY|Colour Grading in DaVinci Resolve
c5n9NdWkvoc|Editing Skills in the Age of AI`.split('\n').map(s=>{let [id,title]=s.split('|');return [id,'6','',title]})
const videos=catalog.concat(shorts).map(([id,c,time,title])=>({id,c:+c,time,title}))
const selectGroup=c=>videos.filter(v=>v.c===c)
const course=selectGroup(4).reverse()
const kits=[
['Story Circle','Map your character’s journey in eight steps and build a story outline.','tools/story.html','circle'],
['Script Editor','Write dialogue, plan visuals and print your script as a PDF.','tools/script.html','script'],
['Storyboard Maker','Arrange image references, shot numbers and notes for each frame.','tools/storyboard.html','board'],
['Shot List Maker','Plan angles, camera movement and equipment for shoot day.','tools/shotlist.html','list'],
['Cinematic Composition','Study 42 framing techniques with animated guides and real examples.','tools/composition.html','frame'],
['Camera Lab','Experiment with lenses, depth of field and focus in a virtual camera.','tools/camera.html','camera'],
['Exposure Lab','Change aperture, shutter speed and ISO to balance a shot.','tools/exposure.html','sun']
]
