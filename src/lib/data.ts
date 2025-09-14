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
}

const topics: Topic[] = [
  { id: '1', name: 'Khái niệm cơ bản', slug: 'khai-niem-co-ban', description: 'Những kiến thức nền tảng về tin học và máy tính.' },
  { id: '2', name: 'Phần cứng & Phần mềm', slug: 'phan-cung-phan-mem', description: 'Tìm hiểu về các thành phần vật lý và chương trình của máy tính.' },
  { id: '3', name: 'Mạng máy tính & Internet', slug: 'mang-may-tinh-internet', description: 'Khám phá cách máy tính kết nối và giao tiếp với nhau.' },
  { id: '4', name: 'Thuật toán & Lập trình', slug: 'thuat-toan-lap-trinh', description: 'Bước đầu làm quen với tư duy lập trình và giải quyết vấn đề.' },
];

const posts: Post[] = [
  {
    id: 'post-1',
    slug: 'may-tinh-la-gi',
    title: 'Bài 1: Máy tính là gì?',
    excerpt: 'Tìm hiểu định nghĩa cơ bản về máy tính và vai trò của nó trong cuộc sống hiện đại.',
    content: `Máy tính là một thiết bị điện tử có khả năng lưu trữ, truy xuất và xử lý dữ liệu. Nó có thể thực hiện các phép tính phức tạp và đưa ra các quyết định logic với tốc độ cực nhanh.\n\nMột hệ thống máy tính hoàn chỉnh bao gồm ba thành phần chính: Phần cứng (Hardware), Phần mềm (Software), và Dữ liệu (Data). Phần cứng là các bộ phận vật lý bạn có thể chạm vào, như màn hình, bàn phím, CPU. Phần mềm là các chương trình và hệ điều hành điều khiển phần cứng hoạt động. Dữ liệu là thông tin mà máy tính xử lý.`,
    topicId: '1',
    imageUrl: placeholderImages[0].imageUrl,
    imageHint: placeholderImages[0].imageHint,
  },
  {
    id: 'post-2',
    slug: 'thong-tin-va-du-lieu',
    title: 'Bài 2: Thông tin và Dữ liệu',
    excerpt: 'Phân biệt sự khác nhau giữa dữ liệu (data) và thông tin (information) trong tin học.',
    content: `Trong tin học, "dữ liệu" và "thông tin" là hai khái niệm liên quan nhưng không hoàn toàn giống nhau.\n\nDữ liệu (Data) là các sự kiện, số liệu thô, chưa được xử lý. Ví dụ: danh sách điểm số của học sinh trong một lớp. Tự bản thân nó, dữ liệu có thể không mang nhiều ý nghĩa.\n\nThông tin (Information) là dữ liệu đã được xử lý, tổ chức và trình bày theo một cách có ý nghĩa. Ví dụ: từ danh sách điểm số, ta tính ra điểm trung bình của cả lớp. Con số "7.5" là thông tin, vì nó cho ta biết một điều gì đó cụ thể về kết quả học tập của lớp.`,
    topicId: '1',
    imageUrl: placeholderImages[1].imageUrl,
    imageHint: placeholderImages[1].imageHint,
  },
  {
    id: 'post-3',
    slug: 'cpu-bo-nao-cua-may-tinh',
    title: 'Bài 3: CPU - Bộ não của máy tính',
    excerpt: 'CPU (Central Processing Unit) là bộ xử lý trung tâm, được coi là bộ não của máy tính.',
    content: `CPU, hay Bộ xử lý trung tâm, là một trong những thành phần quan trọng nhất của phần cứng máy tính. Nó chịu trách nhiệm thực thi các chỉ thị của chương trình máy tính bằng cách thực hiện các phép tính số học, logic, điều khiển và các hoạt động nhập/xuất (I/O) cơ bản.\n\nTốc độ của CPU, thường được đo bằng Gigahertz (GHz), ảnh hưởng trực tiếp đến hiệu suất tổng thể của máy tính. Một CPU nhanh hơn có thể xử lý nhiều chỉ thị hơn trong một giây, làm cho các ứng dụng chạy mượt mà và nhanh chóng hơn.`,
    topicId: '2',
    imageUrl: placeholderImages[2].imageUrl,
    imageHint: placeholderImages[2].imageHint,
  },
  {
    id: 'post-4',
    slug: 'he-dieu-hanh-la-gi',
    title: 'Bài 4: Hệ điều hành là gì?',
    excerpt: 'Hệ điều hành là phần mềm hệ thống quan trọng nhất, quản lý tất cả phần cứng và phần mềm.',
    content: `Hệ điều hành (Operating System - OS) là một phần mềm hệ thống hoạt động như một giao diện trung gian giữa người dùng và phần cứng máy tính. Nó quản lý tài nguyên phần cứng, cung cấp các dịch vụ chung cho các chương trình ứng dụng, và điều phối việc thực thi của chúng.\n\nMột số hệ điều hành phổ biến bao gồm Microsoft Windows, macOS của Apple, và Linux. Trên thiết bị di động, chúng ta có Android của Google và iOS của Apple. Mỗi hệ điều hành có giao diện và bộ tính năng riêng, nhưng tất cả đều có chung mục tiêu là làm cho máy tính trở nên hữu ích và dễ sử dụng.`,
    topicId: '2',
    imageUrl: placeholderImages[3].imageUrl,
    imageHint: placeholderImages[3].imageHint,
  },
  {
    id: 'post-5',
    slug: 'internet-hoat-dong-nhu-the-nao',
    title: 'Bài 5: Internet hoạt động như thế nào?',
    excerpt: 'Khám phá những nguyên tắc cơ bản đằng sau mạng lưới toàn cầu kết nối hàng tỷ thiết bị.',
    content: `Internet là một mạng lưới máy tính khổng lồ trên toàn cầu, kết nối hàng tỷ thiết bị lại với nhau. Nó hoạt động dựa trên một bộ quy tắc giao tiếp được gọi là bộ giao thức TCP/IP.\n\nKhi bạn gửi một email hoặc truy cập một trang web, dữ liệu của bạn được chia thành các gói nhỏ gọi là "packets". Mỗi gói chứa thông tin về địa chỉ người gửi và người nhận. Các gói này di chuyển độc lập qua mạng lưới Internet, qua nhiều bộ định tuyến (routers), và được lắp ráp lại theo đúng thứ tự tại đích đến. Quá trình này diễn ra cực nhanh, cho phép chúng ta giao tiếp và truy cập thông tin gần như tức thì.`,
    topicId: '3',
    imageUrl: placeholderImages[4].imageUrl,
    imageHint: placeholderImages[4].imageHint,
  },
  {
    id: 'post-6',
    slug: 'dia-chi-ip-va-ten-mien',
    title: 'Bài 6: Địa chỉ IP và Tên miền',
    excerpt: 'Hiểu về địa chỉ IP và tên miền, hai thành phần cốt lõi của việc định danh trên Internet.',
    content: `Mỗi thiết bị kết nối vào Internet đều có một địa chỉ duy nhất gọi là địa chỉ IP (Internet Protocol). Nó giống như địa chỉ nhà của bạn trong thế giới thực, giúp các gói dữ liệu biết được nơi cần đến. Một địa chỉ IPv4 điển hình có dạng như \`192.168.1.1\`.\n\nTuy nhiên, con người khó nhớ các dãy số này. Vì vậy, hệ thống tên miền (Domain Name System - DNS) ra đời. DNS hoạt động như một danh bạ điện thoại của Internet, dịch các tên miền dễ nhớ (như \`google.com\`) thành các địa chỉ IP tương ứng mà máy tính có thể hiểu được.`,
    topicId: '3',
    imageUrl: placeholderImages[5].imageUrl,
    imageHint: placeholderImages[5].imageHint,
  },
  {
    id: 'post-7',
    slug: 'thuat-toan-la-gi',
    title: 'Bài 7: Thuật toán là gì?',
    excerpt: 'Giới thiệu về khái niệm thuật toán, nền tảng của mọi chương trình máy tính.',
    content: `Thuật toán (Algorithm) là một tập hợp hữu hạn các hướng dẫn hoặc quy tắc được xác định rõ ràng, dùng để giải quyết một vấn đề cụ thể hoặc thực hiện một tác vụ. Bạn có thể coi nó như một công thức nấu ăn: có các nguyên liệu (đầu vào), các bước thực hiện (xử lý), và món ăn hoàn thành (đầu ra).\n\nMột thuật toán tốt phải có các tính chất: tính dừng (kết thúc sau một số hữu hạn bước), tính xác định (mỗi bước được định nghĩa rõ ràng), có đầu vào, có đầu ra, và tính hiệu quả. Học về thuật toán là bước đầu tiên để rèn luyện tư duy lập trình.`,
    topicId: '4',
    imageUrl: placeholderImages[6].imageUrl,
    imageHint: placeholderImages[6].imageHint,
  },
  {
    id: 'post-8',
    slug: 'sap-xep-noi-bot',
    title: 'Bài 8: Thuật toán sắp xếp nổi bọt',
    excerpt: 'Học một trong những thuật toán sắp xếp đơn giản và dễ hiểu nhất: Bubble Sort.',
    content: `Sắp xếp nổi bọt (Bubble Sort) là một thuật toán sắp xếp đơn giản. Nó hoạt động bằng cách lặp đi lặp lại qua danh sách, so sánh hai phần tử liền kề và hoán đổi chúng nếu chúng không đúng thứ tự.\n\nQuá trình này được lặp lại cho đến khi không còn lần hoán đổi nào được thực hiện nữa, điều đó có nghĩa là danh sách đã được sắp xếp. Tên của thuật toán bắt nguồn từ cách các phần tử nhỏ hơn hoặc lớn hơn "nổi" lên đầu (hoặc cuối) danh sách như những bong bóng khí.\n\nDù không phải là thuật toán hiệu quả nhất, Bubble Sort là một ví dụ tuyệt vời để bắt đầu học về các thuật toán sắp xếp.`,
    topicId: '4',
    imageUrl: placeholderImages[7].imageUrl,
    imageHint: placeholderImages[7].imageHint,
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
