import { placeholderImages } from './placeholder-images.json';

export interface Topic {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  topicId: string;
  imageUrl: string;
  imageHint: string;
  keyConcepts: string[];
}

const topics: Topic[] = [
  { id: 'lop-6', name: 'Lớp 6', slug: 'lop-6', description: 'Kiến thức tin học dành cho học sinh lớp 6.' },
  { id: 'lop-7', name: 'Lớp 7', slug: 'lop-7', description: 'Kiến thức tin học dành cho học sinh lớp 7.' },
  { id: 'lop-8', name: 'Lớp 8', slug: 'lop-8', description: 'Kiến thức tin học dành cho học sinh lớp 8.' },
  { id: 'lop-9', name: 'Lớp 9', slug: 'lop-9', description: 'Kiến thức tin học dành cho học sinh lớp 9.' },
];

const posts: Post[] = [
  {
    id: 'post-1',
    slug: 'may-tinh-la-gi',
    title: 'Bài 1: Máy tính là gì?',
    excerpt: 'Tìm hiểu định nghĩa cơ bản về máy tính và vai trò của nó trong cuộc sống hiện đại.',
    content: `Máy tính là một thiết bị điện tử có khả năng lưu trữ, truy xuất và xử lý dữ liệu. Nó có thể thực hiện các phép tính phức tạp và đưa ra các quyết định logic với tốc độ cực nhanh.\n\nMột hệ thống máy tính hoàn chỉnh bao gồm ba thành phần chính: Phần cứng (Hardware), Phần mềm (Software), và Dữ liệu (Data). Phần cứng là các bộ phận vật lý bạn có thể chạm vào, như màn hình, bàn phím, CPU. Phần mềm là các chương trình và hệ điều hành điều khiển phần cứng hoạt động. Dữ liệu là thông tin mà máy tính xử lý.`,
    topicId: 'lop-6',
    imageUrl: placeholderImages[0].imageUrl,
    imageHint: placeholderImages[0].imageHint,
    keyConcepts: [
      'Máy tính là công cụ giúp xử lý thông tin một cách hiệu quả.',
      'Hệ thống máy tính gồm 3 thành phần: phần cứng, phần mềm và dữ liệu.',
      'Nhận biết các bộ phận chính của máy tính để bàn (thân máy, màn hình, bàn phím, chuột) và thiết bị di động (màn hình cảm ứng, thân máy).',
    ],
  },
  {
    id: 'post-2',
    slug: 'thong-tin-va-du-lieu',
    title: 'Bài 2: Thông tin và Dữ liệu',
    excerpt: 'Phân biệt sự khác nhau giữa dữ liệu (data) và thông tin (information) trong tin học.',
    content: `Trong tin học, "dữ liệu" và "thông tin" là hai khái niệm liên quan nhưng không hoàn toàn giống nhau.\n\nDữ liệu (Data) là các sự kiện, số liệu thô, chưa được xử lý. Ví dụ: danh sách điểm số của học sinh trong một lớp. Tự bản thân nó, dữ liệu có thể không mang nhiều ý nghĩa.\n\nThông tin (Information) là dữ liệu đã được xử lý, tổ chức và trình bày theo một cách có ý nghĩa. Ví dụ: từ danh sách điểm số, ta tính ra điểm trung bình của cả lớp. Con số "7.5" là thông tin, vì nó cho ta biết một điều gì đó cụ thể về kết quả học tập của lớp.`,
    topicId: 'lop-6',
    imageUrl: placeholderImages[1].imageUrl,
    imageHint: placeholderImages[1].imageHint,
    keyConcepts: [
      'Thông tin là ý nghĩa của dữ liệu, là kết quả của việc xử lí dữ liệu.',
      'Dữ liệu là các số, văn bản, hình ảnh, âm thanh được biểu diễn dưới dạng bit.',
      'Phân biệt được thông tin và dữ liệu qua các ví dụ cụ thể.',
      'Thông tin có thể được biểu diễn đa dạng (văn bản, hình ảnh, âm thanh).',
    ],
  },
  {
    id: 'post-3',
    slug: 'cpu-bo-nao-cua-may-tinh',
    title: 'Bài 3: CPU - Bộ não của máy tính',
    excerpt: 'CPU (Central Processing Unit) là bộ xử lý trung tâm, được coi là bộ não của máy tính.',
    content: `CPU, hay Bộ xử lý trung tâm, là một trong những thành phần quan trọng nhất của phần cứng máy tính. Nó chịu trách nhiệm thực thi các chỉ thị của chương trình máy tính bằng cách thực hiện các phép tính số học, logic, điều khiển và các hoạt động nhập/xuất (I/O) cơ bản.\n\nTốc độ của CPU, thường được đo bằng Gigahertz (GHz), ảnh hưởng trực tiếp đến hiệu suất tổng thể của máy tính. Một CPU nhanh hơn có thể xử lý nhiều chỉ thị hơn trong một giây, làm cho các ứng dụng chạy mượt mà và nhanh chóng hơn.`,
    topicId: 'lop-7',
    imageUrl: placeholderImages[2].imageUrl,
    imageHint: placeholderImages[2].imageHint,
    keyConcepts: [
        'CPU (Bộ xử lí trung tâm) là thành phần quan trọng nhất, thực hiện và điều khiển việc thực hiện chương trình.',
        'Bộ nhớ chính (RAM) là nơi chương trình được nạp vào để thực hiện và là nơi lưu dữ liệu đang được xử lí.',
        'Thiết bị vào (Input) dùng để đưa thông tin vào máy tính (bàn phím, chuột).',
        'Thiết bị ra (Output) dùng để đưa thông tin ra từ máy tính (màn hình, máy in).',
    ],
  },
  {
    id: 'post-4',
    slug: 'he-dieu-hanh-la-gi',
    title: 'Bài 4: Hệ điều hành là gì?',
    excerpt: 'Hệ điều hành là phần mềm hệ thống quan trọng nhất, quản lý tất cả phần cứng và phần mềm.',
    content: `Hệ điều hành (Operating System - OS) là một phần mềm hệ thống hoạt động như một giao diện trung gian giữa người dùng và phần cứng máy tính. Nó quản lý tài nguyên phần cứng, cung cấp các dịch vụ chung cho các chương trình ứng dụng, và điều phối việc thực thi của chúng.\n\nMột số hệ điều hành phổ biến bao gồm Microsoft Windows, macOS của Apple, và Linux. Trên thiết bị di động, chúng ta có Android của Google và iOS của Apple. Mỗi hệ điều hành có giao diện và bộ tính năng riêng, nhưng tất cả đều có chung mục tiêu là làm cho máy tính trở nên hữu ích và dễ sử dụng.`,
    topicId: 'lop-7',
    imageUrl: placeholderImages[3].imageUrl,
    imageHint: placeholderImages[3].imageHint,
    keyConcepts: [
        'Hệ điều hành là phần mềm hệ thống điều khiển và quản lí mọi hoạt động của máy tính.',
        'Hệ điều hành quản lí các tệp tin trên bộ nhớ ngoài, tạo ra một cơ chế tổ chức tệp tin có hệ thống.',
        'Hệ điều hành cung cấp giao diện giữa người dùng và máy tính.',
        'Nêu được ví dụ về một số hệ điều hành phổ biến: Windows, macOS, Linux, Android, iOS.',
    ],
  },
  {
    id: 'post-5',
    slug: 'internet-hoat-dong-nhu-the-nao',
    title: 'Bài 5: Internet hoạt động như thế nào?',
    excerpt: 'Khám phá những nguyên tắc cơ bản đằng sau mạng lưới toàn cầu kết nối hàng tỷ thiết bị.',
    content: `Internet là một mạng lưới máy tính khổng lồ trên toàn cầu, kết nối hàng tỷ thiết bị lại với nhau. Nó hoạt động dựa trên một bộ quy tắc giao tiếp được gọi là bộ giao thức TCP/IP.\n\nKhi bạn gửi một email hoặc truy cập một trang web, dữ liệu của bạn được chia thành các gói nhỏ gọi là "packets". Mỗi gói chứa thông tin về địa chỉ người gửi và người nhận. Các gói này di chuyển độc lập qua mạng lưới Internet, qua nhiều bộ định tuyến (routers), và được lắp ráp lại theo đúng thứ tự tại đích đến. Quá trình này diễn ra cực nhanh, cho phép chúng ta giao tiếp và truy cập thông tin gần như tức thì.`,
    topicId: 'lop-8',
    imageUrl: placeholderImages[4].imageUrl,
    imageHint: placeholderImages[4].imageHint,
    keyConcepts: [
        'Internet là mạng máy tính lớn nhất, kết nối các máy tính và mạng máy tính trên toàn thế giới.',
        'Giao thức truyền thông là bộ quy tắc phải tuân thủ khi giao tiếp trong mạng.',
        'Giao thức TCP/IP là bộ giao thức được dùng phổ biến nhất trên Internet.',
        'Dữ liệu được chia thành các gói tin (packet) để truyền đi trên mạng.',
    ],
  },
  {
    id: 'post-6',
    slug: 'dia-chi-ip-va-ten-mien',
    title: 'Bài 6: Địa chỉ IP và Tên miền',
    excerpt: 'Hiểu về địa chỉ IP và tên miền, hai thành phần cốt lõi của việc định danh trên Internet.',
    content: `Mỗi thiết bị kết nối vào Internet đều có một địa chỉ duy nhất gọi là địa chỉ IP (Internet Protocol). Nó giống như địa chỉ nhà của bạn trong thế giới thực, giúp các gói dữ liệu biết được nơi cần đến. Một địa chỉ IPv4 điển hình có dạng như \`192.168.1.1\`.\n\nTuy nhiên, con người khó nhớ các dãy số này. Vì vậy, hệ thống tên miền (Domain Name System - DNS) ra đời. DNS hoạt động như một danh bạ điện thoại của Internet, dịch các tên miền dễ nhớ (như \`google.com\`) thành các địa chỉ IP tương ứng mà máy tính có thể hiểu được.`,
    topicId: 'lop-8',
    imageUrl: placeholderImages[5].imageUrl,
    imageHint: placeholderImages[5].imageHint,
    keyConcepts: [
        'Mỗi máy tính trên Internet có một địa chỉ IP duy nhất để định danh.',
        'Tên miền được sử dụng thay cho địa chỉ IP khó nhớ.',
        'Hệ thống DNS (Domain Name System) thực hiện việc chuyển đổi qua lại giữa tên miền và địa chỉ IP.',
        'Mỗi địa chỉ website (URL) bao gồm giao thức, tên miền và đường dẫn tới tệp.',
    ],
  },
  {
    id: 'post-7',
    slug: 'thuat-toan-la-gi',
    title: 'Bài 7: Thuật toán là gì?',
    excerpt: 'Giới thiệu về khái niệm thuật toán, nền tảng của mọi chương trình máy tính.',
    content: `Thuật toán (Algorithm) là một tập hợp hữu hạn các hướng dẫn hoặc quy tắc được xác định rõ ràng, dùng để giải quyết một vấn đề cụ thể hoặc thực hiện một tác vụ. Bạn có thể coi nó như một công thức nấu ăn: có các nguyên liệu (đầu vào), các bước thực hiện (xử lý), và món ăn hoàn thành (đầu ra).\n\nMột thuật toán tốt phải có các tính chất: tính dừng (kết thúc sau một số hữu hạn bước), tính xác định (mỗi bước được định nghĩa rõ ràng), có đầu vào, có đầu ra, và tính hiệu quả. Học về thuật toán là bước đầu tiên để rèn luyện tư duy lập trình.`,
    topicId: 'lop-9',
    imageUrl: placeholderImages[6].imageUrl,
    imageHint: placeholderImages[6].imageHint,
    keyConcepts: [
        'Thuật toán là một dãy hữu hạn các bước, mỗi bước mô tả chính xác các phép toán phải thực hiện để giải một bài toán.',
        'Mô tả thuật toán có thể dùng phương pháp liệt kê các bước hoặc sơ đồ khối.',
        'Hiểu được các tính chất của thuật toán: tính dừng, tính xác định, tính đúng đắn.',
        'Biểu diễn được một số thuật toán đơn giản bằng một trong hai cách trên.',
    ],
  },
  {
    id: 'post-8',
    slug: 'sap-xep-noi-bot',
    title: 'Bài 8: Thuật toán sắp xếp nổi bọt',
    excerpt: 'Học một trong những thuật toán sắp xếp đơn giản và dễ hiểu nhất: Bubble Sort.',
    content: `Sắp xếp nổi bọt (Bubble Sort) là một thuật toán sắp xếp đơn giản. Nó hoạt động bằng cách lặp đi lặp lại qua danh sách, so sánh hai phần tử liền kề và hoán đổi chúng nếu chúng không đúng thứ tự.\n\nQuá trình này được lặp lại cho đến khi không còn lần hoán đổi nào được thực hiện nữa, điều đó có nghĩa là danh sách đã được sắp xếp. Tên của thuật toán bắt nguồn từ cách các phần tử nhỏ hơn hoặc lớn hơn "nổi" lên đầu (hoặc cuối) danh sách như những bong bóng khí.\n\nDù không phải là thuật toán hiệu quả nhất, Bubble Sort là một ví dụ tuyệt vời để bắt đầu học về các thuật toán sắp xếp.`,
    topicId: 'lop-9',
    imageUrl: placeholderImages[7].imageUrl,
    imageHint: placeholderImages[7].imageHint,
    keyConcepts: [
        'Hiểu được ý tưởng chính của thuật toán sắp xếp nổi bọt: lặp lại việc so sánh và đổi chỗ các cặp phần tử liền kề nếu chúng sai thứ tự.',
        'Mô tả được thuật toán sắp xếp nổi bọt bằng cách liệt kê hoặc dùng sơ đồ khối.',
        'Mô phỏng (chạy tay) được thuật toán với một bộ dữ liệu đầu vào cụ thể.',
        'Biết được độ phức tạp của thuật toán trong trường hợp tốt nhất, xấu nhất.',
    ],
  },
];


export function getTopics(): Topic[] {
  return topics;
}

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((topic) => topic.slug === slug);
}

export function getPosts(): Post[] {
  return posts;
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPostsByTopic(topicId: string): Post[] {
  return posts.filter((post) => post.topicId === topicId);
}
